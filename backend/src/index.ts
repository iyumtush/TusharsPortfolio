import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import validator from "validator";

// Load environment variables
dotenv.config();

console.log("===== ENV DEBUG =====");
console.log(
  Object.keys(process.env).filter(
    (key) => key.includes("EMAIL") || key.includes("BREVO")
  )
);
console.log("SENDER_EMAIL:", process.env.SENDER_EMAIL);
console.log("EMAIL_FROM:", process.env.EMAIL_FROM);
console.log("===== END ENV DEBUG =====");

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS
const envOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((o) => o.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const allowedOrigins = [
  "https://iyumtush.runs-on.dev",
  "https://tushardev-bice.vercel.app",
  "http://localhost:3000",
  "http://localhost:3001",
  ...envOrigins,
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
        return callback(null, true);
      }
      console.warn(`Blocked CORS origin: ${origin}`);
      return callback(null, false);
    },
    methods: ["POST", "GET", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

// Main send email endpoint
app.post("/api/send", async (req: express.Request, res: express.Response) => {
  const { senderName, senderEmail, reasonToContact, senderMsg } = req.body;

  if (
    !senderName ||
    !senderEmail ||
    !reasonToContact ||
    !senderMsg ||
    typeof senderName !== "string" ||
    typeof senderEmail !== "string" ||
    typeof reasonToContact !== "string" ||
    typeof senderMsg !== "string"
  ) {
    return res.status(400).json({ error: "Invalid input data" });
  }

  if (!validator.isEmail(senderEmail)) {
    return res.status(400).json({ error: "Email format is not valid" });
  }

  // Generate Email HTML Content (Visual replica of react-email template)
  const emailHtml = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Message Received</title>
      </head>
      <body style="margin:0;padding:0;background:#f5f7fb;font-family:Arial,Helvetica,sans-serif;color:#111827;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f5f7fb; padding: 40px 0;">
          <tr>
            <td align="center">
              <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="background-color:#ffffff; border-radius:16px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); padding: 40px;">
                <tr>
                  <td style="text-align: center; padding-bottom: 24px;">
                    <div style="display:inline-block;background:#f3e8ff;color:#7c3aed;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;">Message Received</div>
                    <h1 style="margin:18px 0 8px;font-size:30px;font-weight:700;color:#111827;">Thank you for reaching out.</h1>
                    <p style="margin:0;color:#6b7280;font-size:16px;line-height:1.7;">Your message has been delivered successfully. I'll review it personally and get back to you as soon as possible.</p>
                  </td>
                </tr>
                <tr>
                  <td style="font-size:16px;line-height:1.7;color:#111827 !important;padding-bottom:24px;">
                    <p style="margin:0;color:#111827;font-size:16px;">Hi <strong>${senderName}</strong>,</p>
                    <p style="margin:16px 0 0;color:#4b5563;line-height:1.8;">
                    Thanks for taking the time to contact me. I've received your message and a copy of your submission is included below for your reference.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="border:1px solid #d1d5db;border-radius:10px;padding:20px;background:#fafafa;color:#111827 !important;font-size:14px;line-height:1.7;">
                    <table role="presentation" width="100%" cellpadding="8" cellspacing="0" style="font-size:14px;color:#111827;">
                    <tr><td width="140" style="font-weight:600;color:#6b7280;">Reason</td><td>${reasonToContact}</td></tr>
                    <tr><td width="140" style="font-weight:600;color:#6b7280;">Email</td><td>${senderEmail}</td></tr>
                    <tr><td style="font-weight:600;color:#6b7280;vertical-align:top;">Message</td><td><div style="background:#fff;border:1px solid #e5e7eb;border-radius:8px;padding:14px;line-height:1.7;">${senderMsg.replace(/\n/g,"<br>")}</div></td></tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding: 32px 0 16px;">
                    <a href="https://tushardev-bice.vercel.app" target="_blank" style="background-color: #7c3aed; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: 600; font-size: 16px; display: inline-block;">
                      Visit Portfolio
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="text-align: center; font-size: 12px; color: #6b7280; padding-bottom: 24px;">
                    Typically, I respond within 24 hours on business days.
                  </td>
                </tr>
                <tr>
                  <td style="border-top: 1px solid #e5e7eb; margin: 0 0 24px;"></td>
                </tr>
                <tr>
                  <td style="text-align: center; font-size: 14px; color: #6b7280; line-height: 1.4;">
                    <p style="margin:0;font-weight:700;color:#111827;">Tushar Ingale</p>
                    <p style="margin:6px 0 14px;color:#6b7280;">Full Stack Developer</p>
                    <p style="margin:0;">
                      <a href="https://tushardev-bice.vercel.app" style="color:#7c3aed;text-decoration:none;margin-right:18px;">Portfolio</a>
                      <a href="https://github.com/iyumtush" style="color:#7c3aed;text-decoration:none;margin-right:18px;">GitHub</a>
                      <a href="https://linkedin.com/in/tushar-ingale" style="color:#7c3aed;text-decoration:none;">LinkedIn</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  const mailOptions = {
    from: `"Tushar Ingale - Contact Team" <${process.env.EMAIL_FROM}>`,
    to: `${senderName} <${senderEmail}>`,
    bcc: process.env.EMAIL_FROM, // Send a copy to yourself
    subject: "Your message has landed! 🚀 We'll get back to you shortly",
    html: emailHtml,
    headers: {
      "X-Entity-Ref-ID": "newmail",
    },
  };

  try {
    const senderAddress = process.env.SENDER_EMAIL || process.env.EMAIL_FROM;
    if (!senderAddress) {
      console.error("Missing sender email. Set SENDER_EMAIL or EMAIL_FROM in the environment.");
      return res.status(500).json({
        error: "Server configuration error: sender email is missing.",
      });
    }

    console.log("Using sender:", senderAddress);
    console.log("Brevo API key present:", !!process.env.BREVO_API_KEY);

    // First request: send inquiry to yourself
    const inquiryHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>New Portfolio Inquiry</title>
</head>
<body style="margin:0;padding:32px;background:#f5f7fb;font-family:Arial,Helvetica,sans-serif;color:#111827;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
<tr>
<td align="center">
<table role="presentation" width="620" cellpadding="0" cellspacing="0" style="background:#ffffff;border:1px solid #e5e7eb;border-radius:16px;padding:36px;box-shadow:0 8px 24px rgba(15,23,42,.08);">
<tr><td>
<div style="display:inline-block;background:#f3e8ff;color:#7c3aed;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:700;letter-spacing:.04em;">NEW MESSAGE</div>
<h1 style="margin:16px 0 8px;font-size:28px;color:#111827;">Portfolio Inquiry</h1>
<p style="margin:0;color:#6b7280;line-height:1.6;">A visitor has submitted a new contact request from your portfolio website.</p>
</td></tr>
<tr><td style="padding-top:28px;">
<table width="100%" cellpadding="12" cellspacing="0" style="border:1px solid #e5e7eb;border-radius:12px;background:#fafafa;">
<tr><td style="color:#111827;"><strong>Name</strong><br>${senderName}</td></tr>
<tr><td style="color:#111827;"><strong>Email</strong><br><a href="mailto:${senderEmail}" style="color:#7c3aed;text-decoration:none;">${senderEmail}</a></td></tr>
<tr><td style="color:#111827;"><strong>Reason</strong><br>${reasonToContact}</td></tr>
<tr><td style="color:#111827;"><strong>Message</strong><div style="margin-top:12px;background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:16px;line-height:1.7;">${senderMsg.replace(/\n/g,"<br>")}</div></td></tr>
</table>
</td></tr>
<tr><td align="center" style="padding:30px 0 22px;">
<a href="mailto:${senderEmail}?subject=Re:%20${encodeURIComponent(reasonToContact)}" style="display:inline-block;background:#7c3aed;color:#ffffff;text-decoration:none;padding:14px 28px;border-radius:10px;font-weight:600;">Reply to ${senderName}</a>
</td></tr>
<tr><td style="border-top:1px solid #e5e7eb;padding-top:18px;text-align:center;color:#6b7280;font-size:13px;line-height:1.7;">
<strong style="color:#111827;">Tushar Ingale</strong><br>
Full Stack Developer<br>
<a href="https://tushardev-bice.vercel.app" style="color:#7c3aed;text-decoration:none;">Portfolio</a>
</td></tr>
</table>
</td>
</tr>
</table>
</body>
</html>
`;

    const inquiryResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": process.env.BREVO_API_KEY || "",
      },
      body: JSON.stringify({
        sender: {
          name: "Tushar Ingale - Contact Team",
          email: senderAddress,
        },
        to: [
          {
            email: senderAddress || "",
            name: "Tushar Ingale",
          },
        ],
        replyTo: {
          email: senderEmail,
          name: senderName,
        },
        subject: `New Portfolio Inquiry: ${reasonToContact}`,
        htmlContent: inquiryHtml,
      }),
    });

    if (!inquiryResponse.ok) {
      const errorText = await inquiryResponse.text();
      console.error("Brevo API Error (Inquiry):", errorText);
      return res.status(500).json({
        error: "Brevo inquiry request failed",
        details: errorText,
      });
    }

    // Second request: send acknowledgement to visitor
    const ackResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": process.env.BREVO_API_KEY || "",
      },
      body: JSON.stringify({
        sender: {
          name: "Tushar Ingale - Contact Team",
          email: senderAddress,
        },
        to: [
          {
            email: senderEmail,
            name: senderName,
          },
        ],
        subject: mailOptions.subject,
        htmlContent: emailHtml,
      }),
    });

    if (!ackResponse.ok) {
      const errorText = await ackResponse.text();
      console.error("Brevo API Error (Acknowledgement):", errorText);
      return res.status(500).json({
        error: "Brevo acknowledgement request failed",
        details: errorText,
      });
    }

    return res.status(200).json({
      message: `Email has been sent to ${senderEmail} successfully`,
    });
  } catch (err) {
    console.error("Brevo request failed:", err);
    return res.status(500).json({ error: "Failed to send email" });
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date() });
});

// Start the server
app.listen(PORT, () => {
  console.log(`⚡️[server]: Backend is running at https://tusharsportfolio.onrender.com`);
});
