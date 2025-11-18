let consumer;

export function createCable() {
  if (typeof window === "undefined") {
    // SSR: do nothing
    return null;
  }
  if (!consumer) {
    // Dynamically import actioncable only on client
    const cable = require("actioncable");
    consumer = cable.createConsumer("ws://localhost:3000/cable");
  }
  return consumer;
}
