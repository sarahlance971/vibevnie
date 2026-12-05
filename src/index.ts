import express, { Application, Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import "./config/firebase";
import bot, { startBot } from "./bot/telegram";
import messageRoutes from "./routes/messages";

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;
const WEBHOOK_URL = process.env.WEBHOOK_URL;
const WEBHOOK_PATH = process.env.WEBHOOK_PATH || "/webhook";

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use(
//   cors({
//     origin: `${process.env.FRONTEND_URL}`,
//     credentials: true,
//   })
// );
app.use(cors());

// Health check route
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.use("/api/messages", messageRoutes);

// Webhook middleware (MUST be before 404 handler)
if (WEBHOOK_URL) {
  app.use(bot.webhookCallback(WEBHOOK_PATH));
  console.log(`📍 Webhook middleware registered at ${WEBHOOK_PATH}`);
}

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: "Route not found",
    path: req.path,
  });
});

// Error handling middleware
app.use((err: Error, _req: Request, res: Response, _next: any) => {
  console.error("Error:", err.stack);
  res.status(500).json({
    error: "Internal server error",
    message: err.message,
  });
});

// Start server
app.listen(PORT, async () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);

  if (WEBHOOK_URL) {
    try {
      await bot.telegram.deleteWebhook({ drop_pending_updates: true });
      await bot.telegram.setWebhook(`${WEBHOOK_URL}${WEBHOOK_PATH}`);

      const info = await bot.telegram.getWebhookInfo();
      console.log(
        `✅ Webhook set to: ${WEBHOOK_URL}${WEBHOOK_PATH}\n \n📋 Webhook info:`,
        info
      );
    } catch (error) {
      console.error("❌ Webhook setup failed:", error);
      await startBot();
    }
  } else {
    await startBot();
  }
});

export default app;
