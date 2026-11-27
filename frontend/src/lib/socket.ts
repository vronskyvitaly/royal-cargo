import { io, Socket } from "socket.io-client";
import { getToken } from "@/lib/auth";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io({
      path: "/socket.io",
      transports: ["polling"],
      // Sent in the handshake so the server can tie this connection to a user
      // for presence ("who is online"). Re-read on every (re)connect.
      auth: (cb) => cb({ token: getToken() ?? "" }),
    });
  }
  return socket;
}
