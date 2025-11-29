import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { google } from "googleapis";

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=google-drive',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('Google Drive not connected');
  }
  return accessToken;
}

async function getGoogleSheetsClient() {
  const accessToken = await getAccessToken();
  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({ access_token: accessToken });
  return google.sheets({ version: 'v4', auth: oauth2Client });
}

async function getOrCreateSpreadsheet() {
  const sheetsClient = await getGoogleSheetsClient();
  const accessToken = await getAccessToken();
  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({ access_token: accessToken });
  const drive = google.drive({ version: 'v3', auth: oauth2Client });
  
  const response = await drive.files.list({
    q: "name='HSG Messages' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false",
    spaces: 'drive',
    pageSize: 1,
    fields: 'files(id, name)',
  });

  let spreadsheetId: string;
  let isNewSpreadsheet = false;
  
  if (response.data.files && response.data.files.length > 0) {
    spreadsheetId = response.data.files[0].id!;
  } else {
    const sheetsResponse = await sheetsClient.spreadsheets.create({
      requestBody: {
        properties: {
          title: 'HSG Messages',
        },
      },
    });
    spreadsheetId = sheetsResponse.data.spreadsheetId!;
    isNewSpreadsheet = true;
  }

  return { spreadsheetId, isNewSpreadsheet };
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, phone, message, timestamp } = req.body;

      if (!name || !phone || !message) {
        return res.status(400).json({ error: "جميع الحقول مطلوبة" });
      }

      if (!name.trim() || !phone.trim() || !message.trim()) {
        return res.status(400).json({ error: "لا يمكن ترك الحقول فارغة" });
      }

      const contactData = {
        id: Date.now(),
        name: name.trim(),
        phone: phone.trim(),
        message: message.trim(),
        timestamp: timestamp || new Date().toLocaleString("ar-SA"),
      };

      const { spreadsheetId, isNewSpreadsheet } = await getOrCreateSpreadsheet();
      const sheetsClient = await getGoogleSheetsClient();

      const rows = [];
      
      if (isNewSpreadsheet) {
        rows.push({
          values: [
            { userEnteredValue: { stringValue: 'الرقم' } },
            { userEnteredValue: { stringValue: 'الاسم' } },
            { userEnteredValue: { stringValue: 'رقم الهاتف' } },
            { userEnteredValue: { stringValue: 'الرسالة' } },
            { userEnteredValue: { stringValue: 'التاريخ والوقت' } }
          ]
        });
      }

      rows.push({
        values: [
          { userEnteredValue: { numberValue: contactData.id } },
          { userEnteredValue: { stringValue: contactData.name } },
          { userEnteredValue: { stringValue: contactData.phone } },
          { userEnteredValue: { stringValue: contactData.message } },
          { userEnteredValue: { stringValue: contactData.timestamp } }
        ]
      });

      await sheetsClient.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: {
          requests: [
            {
              appendCells: {
                sheetId: 0,
                rows: rows,
                fields: '*'
              }
            }
          ]
        }
      });

      res.json({
        success: true,
        message: "تم حفظ الرسالة بنجاح في Google Drive",
      });
    } catch (error) {
      console.error("Error saving contact:", error);
      res.status(500).json({ error: "حدث خطأ في حفظ الرسالة. يرجى المحاولة مرة أخرى." });
    }
  });

  return httpServer;
}
