import { Router, Request, Response } from "express";
import { db } from "../config/firebase";
import { sendToAdmin, notifyNewUser } from "../bot/telegram";
import { v4 as uuidv4 } from "uuid";
import { DB_NAME } from "../config/config";

const router = Router();

// Interface for request bodies
interface NewUserRequest {
  deviceInfo: {
    timezone?: string;
    device?: string;
    browser?: string;
    os?: string;
    userAgent?: string;
    ip?: string;
    location?: string;
  };
}

interface SendMessageRequest {
  userId: string;
  message: string;
}

router.post("/new-user", async (req: Request, res: Response): Promise<void> => {
  try {
    const { deviceInfo } = req.body as NewUserRequest;

    const userId = uuidv4();

    // Create user session in Firestore
    await db
      .collection(DB_NAME)
      .doc(userId)
      .set({
        createdAt: new Date(),
        deviceInfo: deviceInfo || {},
        lastActive: new Date(),
        status: "active",
      });

    await notifyNewUser(userId, deviceInfo);

    res.status(200).json({
      success: true,
      userId,
      message: "User session created and admin notified",
    });
  } catch (error) {
    console.error("Error creating new user session:", error);
    res.status(500).json({
      success: false,
      error: "Failed to create user session",
    });
  }
});

// POST /api/messages/send - Send message from user to admin
router.post("/send", async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId, message } = req.body as SendMessageRequest;

    if (!userId || !message) {
      res.status(400).json({
        success: false,
        error: "userId and message are required",
      });
      return;
    }

    // Send to admin via Telegram
    const sent = await sendToAdmin(userId, message);

    if (sent) {
      res.status(200).json({
        success: true,
        message: "Message sent to admin",
      });
    } else {
      res.status(500).json({
        success: false,
        error: "Failed to send message to admin",
      });
    }
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({
      success: false,
      error: "Failed to send message",
    });
  }
});

export default router;
