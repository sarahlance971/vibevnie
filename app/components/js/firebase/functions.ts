import { DB_NAME } from "../config";
import { db } from "./firebaseconfig";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  Unsubscribe,
  DocumentData,
} from "firebase/firestore";

export interface Message {
  id: string;
  read: boolean;
  message: string;
  timestamp: Date;
}

export const listenToMessages = (
  userId: string,
  callback: (messages: Message[]) => void,
): Unsubscribe => {
  const messagesRef = collection(
    db,
    DB_NAME,

    userId,
    "messages",
  );
  const messagesQuery = query(messagesRef, orderBy("timestamp", "asc"));

  const unsubscribe = onSnapshot(
    messagesQuery,
    (snapshot) => {
      const messages: Message[] = snapshot.docs.map((doc) => {
        const data = doc.data() as DocumentData;
        return {
          id: doc.id,
          read: data.read || false,

          message: data.message,
          timestamp: data.timestamp?.toDate() || new Date(),
        };
      });

      callback(messages);
    },
    (error) => {
      console.error("Error listening to messages:", error);
    },
  );

  return unsubscribe;
};
