"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type ChatRoom = {
  id: number;
  name: string;
};

export default function RoomsPage() {
  const [rooms, setRooms] = useState<ChatRoom[]>([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/chat_rooms")
      .then((res) => res.json())
      .then((data) => setRooms(data));
  }, []);

  function createRoom() {
    fetch("http://localhost:3000/chat_rooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    })
      .then((res) => res.json())
      .then((room) => setRooms((prev) => [...prev, room]));

    setName("");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Chat Rooms</h1>

      <div>
        {rooms.map((room) => (
          <div key={room.id}>
            <Link href={`/rooms/${room.id}`}>
              <button style={{ margin: "5px 0" }}>
                Join Room: {room.name}
              </button>
            </Link>
          </div>
        ))}
      </div>

      <h2>Create New Room</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Room name"
      />
      <button onClick={createRoom}>Create</button>
    </div>
  );
}