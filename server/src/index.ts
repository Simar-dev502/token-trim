
import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import leadsRouter from "./leads.js";
import { connectDB } from "./db.js";
import dns from "node:dns";
import reportsRouter from "./reports.js";
import Report from "./reportModel.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

const PORT = Number(process.env.PORT) || 5000;

const CLIENT_URL = (
  process.env.CLIENT_URL || "http://localhost:5173"
).replace(/\/$/, "");

const SERVER_PUBLIC_URL = (
  process.env.SERVER_PUBLIC_URL || `http://localhost:${PORT}`
).replace(/\/$/, "");

// Security headers
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: CLIENT_URL,
    methods: ["GET", "POST"],
  })
);

// Request body size limit
app.use(express.json({ limit: "10kb" }));

// General API rate limit
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

app.use("/api/leads", leadsRouter);
app.use("/api/reports", reportsRouter);

// Escape HTML values before inserting them into metadata.
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

// Social sharing route: Open Graph + X Card
app.get("/r/:shareId", async (req, res) => {
  try {
    const report = await Report.findOne({
      shareId: req.params.shareId,
    }).select(
      "shareId currentMonthlyCost optimizedMonthlyCost monthlySavings annualSavings"
    );

    if (!report) {
      return res.status(404).send(`
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <title>Report Not Found | TokenTrim</title>
          </head>
          <body>
            <h1>Report not found</h1>
            <p>This shared report may have been removed or does not exist.</p>
            <a href="${CLIENT_URL}">Back to TokenTrim</a>
          </body>
        </html>
      `);
    }

    const title = "LLM Cost Optimization Report | TokenTrim";

    const description = escapeHtml(
      `Estimated monthly savings: $${report.monthlySavings.toFixed(2)}. View this TokenTrim cost optimization report.`
    );

    const imageUrl = `${CLIENT_URL}/og-image.png`;

    const reportUrl = `${SERVER_PUBLIC_URL}/r/${encodeURIComponent(
      report.shareId
    )}`;

    const frontendUrl = `${CLIENT_URL}/?report=${encodeURIComponent(
      report.shareId
    )}`;

    const html = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />

          <title>${title}</title>
          <meta name="description" content="${description}" />

          <link rel="canonical" href="${reportUrl}" />

          <!-- Open Graph metadata -->
          <meta property="og:type" content="website" />
          <meta property="og:title" content="${title}" />
          <meta property="og:description" content="${description}" />
          <meta property="og:url" content="${reportUrl}" />
          <meta property="og:image" content="${imageUrl}" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:site_name" content="TokenTrim" />

          <!-- X / Twitter Card metadata -->
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="${title}" />
          <meta name="twitter:description" content="${description}" />
          <meta name="twitter:image" content="${imageUrl}" />

          <!-- Redirect visitors to the React report page -->
          <meta http-equiv="refresh" content="0;url=${frontendUrl}" />
        </head>

        <body>
          <h1>TokenTrim Cost Report</h1>
          <p>${description}</p>
          <p>
            <a href="${frontendUrl}">View Full Report</a>
          </p>
        </body>
      </html>
    `;

    return res.status(200).type("html").send(html);
  } catch (error) {
    console.error("Share page error:", error);

    return res.status(500).send("Unable to load shared report.");
  }
});

// Health check
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "TokenTrim API is running",
    environment: process.env.NODE_ENV || "development",
  });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Start server only after successful database connection
async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`TokenTrim API running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error);
    process.exit(1);
  }
}

startServer();
