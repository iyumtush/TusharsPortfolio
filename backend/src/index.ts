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
const allowedOrigins = [
  "https://tushardev-bice.vercel.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1 || origin.endsWith(".vercel.app")) {
        return callback(null, true);
      }
      return callback(new Error("CORS policy violation"), false);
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
      <body style="margin:0; padding:0; background-color:#f5f7fb; font-family: Arial, sans-serif; color: #111827;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f5f7fb; padding: 40px 0;">
          <tr>
            <td align="center">
              <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="background-color:#ffffff; border-radius:16px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); padding: 40px;">
                <tr>
                  <td style="text-align: center; padding-bottom: 24px;">
                    <h1 style="margin:0; font-size: 28px; font-weight: 700; color: #111827;">Message Received</h1>
                    <p style="margin: 8px 0 0; font-size: 16px; color: #6b7280;">Thanks for contacting Tushar Ingale</p>
                  </td>
                </tr>
                <tr>
                  <td style="font-size: 16px; line-height: 1.5; color: #111827; padding-bottom: 24px;">
                    <p style="margin:0;">Hi ${senderName},</p>
                    <p style="margin:16px 0 0;">
                      Thank you for reaching out. Your message has been received successfully, and I will get back to you as soon as possible.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="border: 1px solid #d1d5db; border-radius: 8px; padding: 20px; background-color: #fafafa; color: #111827; font-size: 14px; line-height: 1.5;">
                    <p style="margin: 0 0 8px;"><strong>Reason:</strong> ${reasonToContact}</p>
                    <p style="margin: 0 0 8px;"><strong>Email:</strong> ${senderEmail}</p>
                    <p style="margin: 0;"><strong>Message:</strong><br />${senderMsg.replace(/\n/g, "<br>")}</p>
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
                    You can reply directly to this email if you have additional information.
                  </td>
                </tr>
                <tr>
                  <td style="border-top: 1px solid #e5e7eb; margin: 0 0 24px;"></td>
                </tr>
                <tr>
                  <td style="text-align: center; font-size: 14px; color: #6b7280; line-height: 1.4;">
                    <p style="margin: 0 0 4px; font-weight: 600; color: #111827;">Tushar Ingale</p>
                    <p style="margin: 0 0 12px;">Full Stack Developer</p>
                    <p style="margin: 0;">
                      <a href="https://github.com/iyumtush" target="_blank" style="color: #7c3aed; text-decoration: none; margin-right: 16px;">GitHub</a>
                      <a href="https://linkedin.com/in/tushar-ingale" target="_blank" style="color: #7c3aed; text-decoration: none;">LinkedIn</a>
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
      <html>
        <body>
          <h2>New Portfolio Inquiry</h2>
          <p><strong>Name:</strong> ${senderName}</p>
          <p><strong>Email:</strong> ${senderEmail}</p>
          <p><strong>Reason to Contact:</strong> ${reasonToContact}</p>
          <p><strong>Message:</strong></p>
          <p>${senderMsg.replace(/\n/g, "<br>")}</p>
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
