"use client";

import { useEffect, useState } from "react";
import { createCable } from "../../../lib/cable";
import { useParams } from "next/navigation";

type Message = {
  user_name: string;
  content: string;
};

export default function RoomChat() {
  const params = useParams();
  const roomId = params.id;

  const [messages, setMessages] = useState<Message[]>([]);
  const [content, setContent] = useState("");
  const cable = createCable();

  useEffect(() => {
    if (!roomId) return;

    const consumer = createCable();

    const channel = consumer.subscriptions.create(
      { channel: "RoomsChannel", room_id: roomId },
      {
        received: (data: Message) => {
          setMessages((prev) => [...prev, data]);
        },
      }
    );

    return () => channel.unsubscribe();
  }, [roomId]);

  function sendMessage() {
    const consumer = createCable();
    const channel = consumer.subscriptions.create({
      channel: "RoomsChannel",
      room_id: roomId,
    });

    channel.send({
      content,
      user_name: "Me",
    });

    setContent("");
  }

  return (
    <div>
      <h1>Room {roomId}</h1>

      <div>
        {messages.map((m, i) => (
          <p key={i}>
            <b>{m.user_name}</b>: {m.content}
          </p>
        ))}
      </div>

      <input
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Say something..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
