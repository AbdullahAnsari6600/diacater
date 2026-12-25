import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

// Load environment variables from backend/.env
dotenv.config({
  path: fileURLToPath(new URL("./.env", import.meta.url)),
});

const app = express();

// Configuration
const PORT = process.env.PORT || 3001;
const MAIL_USER = process.env.MAIL_USER;
const MAIL_PASS = process.env.MAIL_PASS;
const RECIPIENT_EMAIL = "info@diacater.com";

// Verify environment variables
console.log("Mail user loaded:", Boolean(MAIL_USER));
console.log("Mail password loaded:", Boolean(MAIL_PASS));

if (!MAIL_USER || !MAIL_PASS) {
  console.error("Missing email credentials. Check backend/.env");
  process.exit(1);
}

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
  })
);

app.use(express.json({ limit: "20kb" }));

// cPanel SMTP transporter with connection pooling
const transporter = nodemailer.createTransport({
  host: "diacater.com",
  port: 465,
  secure: true,
  auth: {
    user: MAIL_USER,
    pass: MAIL_PASS,
  },
  pool: true,
  maxConnections: 3,
  maxMessages: 100,
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 20000,
});

// Escape HTML to protect email content
const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

// Health check
app.get("/", (_, res) => {
  res.send("Diamond Catering Backend is running");
});

// Test SMTP connection
app.get("/test-email", async (_, res) => {
  try {
    await transporter.verify();

    res.json({
      success: true,
      message: "SMTP connection successful!",
    });
  } catch (error) {
    console.error("SMTP Error:", error);

    res.status(500).json({
      success: false,
      message: "SMTP connection failed.",
    });
  }
});

// Quote request endpoint
app.post("/send-quote", async (req, res) => {
  const requestId = req.headers["x-request-id"] || "No ID";

  console.log("QUOTE REQUEST RECEIVED:", {
    requestId,
    time: new Date().toISOString(),
  });

  const {
    name,
    company,
    email,
    phone,
    service,
    guests,
    location,
    date,
    message,
  } = req.body || {};

  // Required fields
  if (
    typeof name !== "string" || !name.trim() ||
    typeof phone !== "string" || !phone.trim() ||
    typeof date !== "string" || !date.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Name, contact number and service date are required.",
    });
  }

  // Validate optional email
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    email &&
    (typeof email !== "string" || !validEmail.test(email.trim()))
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address.",
    });
  }

  // Validate optional text fields
  const optionalFields = {
    company,
    service,
    guests,
    location,
    message,
  };

  for (const [field, value] of Object.entries(optionalFields)) {
    if (value !== undefined && typeof value !== "string") {
      return res.status(400).json({
        success: false,
        message: `Invalid ${field} field.`,
      });
    }
  }

  try {
    const fields = [
      ["Full Name", name],
      ["Company Name", company],
      ["Email Address", email],
      ["Contact Number", phone],
      ["Service Required", service],
      ["Number of Meals / Guests", guests],
      ["Project Location", location],
      ["Preferred Service Date", date],
      ["Additional Requirements", message],
    ];

    // Generate customer information rows
    const emailRows = fields
      .map(
        ([label, value]) => `
          <tr>
            <td style="
              padding: 13px 16px;
              width: 40%;
              color: #65736d;
              font-size: 13px;
              font-weight: 600;
              border-bottom: 1px solid #eee9df;
              vertical-align: top;
            ">
              ${escapeHtml(label)}
            </td>

            <td style="
              padding: 13px 16px;
              color: #183d32;
              font-size: 14px;
              font-weight: 500;
              border-bottom: 1px solid #eee9df;
              vertical-align: top;
              word-break: break-word;
            ">
              ${escapeHtml(value || "Not provided")}
            </td>
          </tr>
        `
      )
      .join("");

    // Plain-text fallback
    const textBody = fields
      .map(([label, value]) => `${label}: ${value || "Not provided"}`)
      .join("\n");

    // Premium HTML email template
    const html = `
      <!DOCTYPE html>
      <html>
      <body style="
        margin: 0;
        padding: 30px 12px;
        background-color: #f3f1eb;
        font-family: Arial, Helvetica, sans-serif;
      ">

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
          style="
            max-width: 680px;
            margin: 0 auto;
            background: #ffffff;
            border-collapse: collapse;
          ">

          <!-- Header -->
          <tr>
            <td style="
              background-color: #03291f;
              padding: 35px 30px;
              text-align: center;
              border-bottom: 4px solid #c9a45c;
            ">
              <h1 style="
                margin: 0;
                color: #ffffff;
                font-size: 27px;
                letter-spacing: 3px;
                font-weight: 700;
              ">
                DIAMOND
              </h1>

              <p style="
                margin: 7px 0 0;
                color: #c9a45c;
                font-size: 13px;
                letter-spacing: 5px;
                font-weight: 600;
              ">
                CATERING
              </p>
            </td>
          </tr>

          <!-- Main heading -->
          <tr>
            <td style="padding: 35px 30px 20px;">
              <p style="
                margin: 0 0 10px;
                color: #b18b46;
                font-size: 11px;
                font-weight: bold;
                letter-spacing: 2px;
                text-transform: uppercase;
              ">
                WEBSITE ENQUIRY
              </p>

              <h2 style="
                margin: 0;
                color: #063d30;
                font-size: 25px;
                line-height: 1.4;
              ">
                New Quotation Request
              </h2>

              <p style="
                margin: 12px 0 0;
                color: #737d76;
                font-size: 14px;
                line-height: 1.7;
              ">
                A new catering quotation request has been submitted through
                your website. Please find the customer details below.
              </p>
            </td>
          </tr>

          <!-- Gold divider -->
          <tr>
            <td style="padding: 0 30px;">
              <div style="height: 1px; background-color: #e8dfcc;"></div>
            </td>
          </tr>

          <!-- Customer details -->
          <tr>
            <td style="padding: 25px 30px 35px;">

              <h3 style="
                margin: 0 0 15px;
                color: #063d30;
                font-size: 16px;
              ">
                Customer Information
              </h3>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
                style="
                  border: 1px solid #eee9df;
                  border-collapse: collapse;
                  background-color: #fffefa;
                ">
                ${emailRows}
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="
              background-color: #03291f;
              padding: 28px 25px;
              text-align: center;
              border-top: 3px solid #c9a45c;
            ">
              <p style="
                margin: 0;
                color: #e4c98e;
                font-size: 14px;
                font-weight: 600;
              ">
                Delivering Quality. Serving Excellence.
              </p>

              <p style="
                margin: 12px 0 0;
                color: #ffffff;
                font-size: 12px;
              ">
                Diamond Catering
              </p>

              <p style="
                margin: 8px 0 0;
                color: #b8c4bd;
                font-size: 11px;
              ">
                This is an automated notification from your website.
              </p>
            </td>
          </tr>

        </table>

      </body>
      </html>
    `;

    // Send ONLY ONE email
    console.time(`EMAIL-${requestId}`);

    const info = await transporter.sendMail({
      from: `"Diamond Catering" <${MAIL_USER}>`,
      to: RECIPIENT_EMAIL,
      ...(email?.trim() ? { replyTo: email.trim() } : {}),
      subject: "New Catering Quotation Request",
      text: textBody,
      html,
    });

    console.timeEnd(`EMAIL-${requestId}`);

    console.log("EMAIL SENT SUCCESSFULLY:", {
      requestId,
      messageId: info.messageId,
      time: new Date().toISOString(),
    });

    return res.json({
      success: true,
      message: "Quote request sent successfully.",
    });

  } catch (error) {
    console.error("EMAIL ERROR:", {
      requestId,
      message: error.message,
    });

    return res.status(500).json({
      success: false,
      message: "Unable to send your request. Please try again.",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Diamond Catering Backend running on port ${PORT}`);
});



