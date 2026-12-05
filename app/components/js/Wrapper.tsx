"use client";
import React, { createContext, useEffect, useState, useContext } from "react";
import { listenToMessages, Message } from "./firebase/functions";

import { Provider } from "./config";

export interface Props {
  children?: React.ReactNode;
}

export interface UserContextType {
  messages: Message[];
  lastMessage: Message | null;
  setLastMessage: (e: Message) => void;
  userId: string;
  setProvider: (e: Provider | null) => void;
  provider: Provider | null;

  IP: string;
  setEmail: (e: string) => void;
  email: string;
  setPassword: (e: string) => void;
  setIP: (e: string) => void;
  setId: (e: string) => void;
  setLocation: (e: string) => void;
  password: string;
  location: string;
}
export const UserContext = createContext<UserContextType | null>(null);
export const useUserContext = () => useContext(UserContext) as UserContextType;

export default function Wrap({ children }: Props) {
  const [userId, setUserId] = useState("");
  const [IP, setIP] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [location, setLocation] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [lastMessage, setLastMessage] = useState<Message | null>(null);
  const [provider, setProvider] = useState<Provider | null>(null);

  const addProvider = (e: Provider | null) => {
    setProvider(e);
  };
  const setId = (id: string) => {
    document.cookie = `user_id=${id}; path=/`;

    setUserId(id);
  };
  const setIPAddress = (id: string) => {
    setIP(id);
  };
  const setLocationAddress = (id: string) => {
    setLocation(id);
  };

  useEffect(() => {
    const getUser = () => {
      if (userId) {
        return;
      }

      const cookies = document.cookie?.split(";");
      const bearer = cookies?.filter((cookie) => {
        return cookie.includes("user_id");
      });
      let id: string | null;
      if (bearer?.length) {
        id = bearer[0].split("=")[1];
      } else {
        id = null;
      }

      if (id) setUserId(id);
    };
    getUser();
  }, [userId]);

  //listen to messages
  useEffect(() => {
    if (userId) {
      const unsubscribe = listenToMessages(userId, (newMessages) => {
        setMessages(newMessages);
      });

      return () => unsubscribe();
    }
  }, [userId]);

  return (
    <div>
      <UserContext.Provider
        value={{
          userId,
          setProvider: addProvider,
          setIP: setIPAddress,
          setLocation: setLocationAddress,
          messages,
          provider,
          email,
          password,
          IP,
          setEmail,
          location,
          setPassword,
          setId,
          setLastMessage,
          lastMessage,
        }}
      >
        {children}
      </UserContext.Provider>
    </div>
  );
}
