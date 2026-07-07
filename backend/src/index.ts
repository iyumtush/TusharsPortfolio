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
    <html>
      <head>
        <meta charset="utf-8">
        <title>Message Received</title>
        <style>
          body {
            background: radial-gradient(125% 125% at 50% 10%, #000 40%, #6633ee 100%);
            padding: 40px 20px;
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            color: #ffffff;
            line-height: 1.5;
            margin: 0;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            padding: 30px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          }
          .header {
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            padding-bottom: 20px;
            margin-bottom: 30px;
            display: flex;
            align-items: center;
          }
          .logo {
            width: 40px;
            height: 40px;
            object-fit: contain;
            border: 1px solid #6633ee;
            border-radius: 8px;
            padding: 4px;
          }
          .brand {
            font-size: 20px;
            font-weight: bold;
            margin-left: 12px;
            color: #ffffff;
          }
          .heading {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 15px;
            color: #a855f7;
          }
          .text {
            font-size: 16px;
            color: #dddddd;
            margin-bottom: 16px;
          }
          .label {
            font-size: 16px;
            font-weight: bold;
            margin-top: 20px;
            color: #ffffff;
          }
          .code-block {
            background-color: rgba(255,255,255,0.08);
            padding: 16px;
            border-radius: 8px;
            font-family: monospace;
            font-size: 14px;
            white-space: pre-wrap;
            line-height: 1.4;
            color: #ffffff;
            margin-top: 8px;
            border-left: 3px solid #6633ee;
          }
          .social-section {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid rgba(255,255,255,0.1);
            text-align: center;
          }
          .social-links {
            display: inline-flex;
            gap: 12px;
            list-style: none;
            padding: 0;
            margin: 15px 0;
          }
          .social-links li {
            background-color: rgba(255,255,255,0.08);
            padding: 8px 16px;
            border-radius: 8px;
          }
          .social-links a {
            color: #a855f7;
            text-decoration: none;
            font-weight: bold;
            font-size: 14px;
          }
          .footer-text {
            font-size: 12px;
            margin-top: 30px;
            color: #aaaaaa;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <img class="logo" src="https://tushardev-bice.vercel.app/images/logo.png" alt="Logo">
            <span class="brand">Tushar Ingale</span>
          </div>

          <div class="heading">Hey ${senderName}! 🚀</div>
          <div class="text">
            Thanks a bunch for reaching out! 🎉 <br />
            Your message just landed safely in my inbox, and I've already notified the caffeine team (aka me) to get on it ASAP.
          </div>

          <div class="text">
            Here's a quick recap of what you sent, in case you forgot:
          </div>

          <div class="label">📌 Reason to Contact: <strong>${reasonToContact}</strong></div>
          <div class="label">💬 Message:</div>
          <div class="code-block">${senderMsg}</div>

          <div class="text" style="margin-top: 20px;">
            I'll get back to you soon—probably sooner than your food delivery app says "just 10 more minutes." 🍕
          </div>

          <div class="social-section">
            <div class="text" style="font-size: 14px;">Connect with me:</div>
            <ul class="social-links">
              <li><a href="https://github.com/iyumtush" target="_blank">GitHub</a></li>
              <li><a href="https://linkedin.com/in/tushar-ingale" target="_blank">LinkedIn</a></li>
              <li><a href="https://instagram.com/tushar.igl" target="_blank">Instagram</a></li>
            </ul>
          </div>

          <div class="footer-text">
            You're receiving this email because you contacted me via my site. If that wasn't you... it might've been your cat again 🐾
          </div>
        </div>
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
