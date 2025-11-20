"use client";
import { useEffect, useState } from "react";
import { useRef } from "react";
import { createCable } from "../../lib/cable";

export default function Chat() {
type Message = {
  content: string;
  user_name: string;
};

  const [messages, setMessages] = useState<Message[]>([]);
  const [content, setContent] = useState("");
  const channelRef = useRef<any>(null);

  useEffect(() => {
    const cable = createCable();
    if (!cable) return;
    const channel = cable.subscriptions.create(
      { channel: "ChatChannel" },
      {
        received: (data: Message) => {
          setMessages((prev) => [...prev, data]);
        },
      }
    );
    channelRef.current = channel;
    return () => {
      channel.unsubscribe();
    };
  }, []);

  function sendMessage() {
    if (channelRef.current) {
      channelRef.current.send({
        content: content,
        user_name: "Me",
      });
      setContent("");
    }
  }

  return (
    <div>
      <div>
        {messages.map((m, i) => (
          <p key={i}>
            <b>{m.user_name}:</b> {m.content}
          </p>
        ))}
      </div>
      <input
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type message..."
      />
      <button onClick={sendMessage} disabled={!content.trim()}>
        Send
      </button>
    </div>
  );
}