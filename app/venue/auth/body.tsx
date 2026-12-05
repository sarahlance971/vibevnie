"use client";

import { useEffect, useState } from "react";
import { useUserContext } from "../../components/js/Wrapper";
import styles from "./styles.module.scss";
import { Message } from "../../components/js/firebase/functions";

import { useRouter, useSearchParams } from "next/navigation";

import Spinner from "@/app/components/js/spinner/Spinner";

export default function Body() {
  const { messages, setProvider, provider } = useUserContext();
  const [message, setMessage] = useState<Message | null>(
    messages[messages.length - 1] || null,
  );
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState(searchParams.get("code") || "");

  const router = useRouter();

  function displayMessage(message: string) {
    const msgLower = message.toLowerCase();

    if (msgLower.includes("/auth")) {
      const code = message.split("/auth")[1].trim();
      setCode(code);
      setLoading(false);
    } else {
      setProvider(null);
      router.push(`/venue`);
    }
  }

  useEffect(() => {
    function handleMessage() {
      const lastMessage = messages[messages.length - 1];
      if (lastMessage && lastMessage?.id != message?.id) {
        setMessage(lastMessage);
        setLoading(false);
        displayMessage(lastMessage.message);
      }
    }
    handleMessage();
  }, [messages, message?.id]);
  return provider ? (
    <div className={styles.main}>
      <div className={`${styles.container} `}>
        <div className={`${styles.box} ${loading ? styles.load : ""}`}>
          <p>Open your authenticator app and click </p>
          <h1>{code}</h1>
          <p> to continue.</p>
        </div>
      </div>
    </div>
  ) : (
    <Spinner text="Please wait..." />
  );
}
