"use client";

import { useEffect } from "react";
import { createCable } from "@/lib/cable";

export default function NotificationListener() {
  useEffect(() => {
    const cable = createCable();

    const subscription = cable.subscriptions.create(
      { channel: "NotificationsChannel" },
      {
        received(data) {
          console.log("Received from Rails:", data);
        }
      }
    );

    return () => {
      cable.subscriptions.remove(subscription);
    };
  }, []);

  return;
}