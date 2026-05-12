import { Server } from "socket.io";

export class WebsocketService {

  private io: Server;

  constructor(server: any) {

    this.io = new Server(server, {
      cors: {
        origin: "*",
      },
    });
  }

  initialize() {

    this.io.on(
      "connection",
      (socket) => {

        console.log(
          "Client connected:",
          socket.id
        );

        socket.on(
          "disconnect",
          () => {

            console.log(
              "Client disconnected:",
              socket.id
            );

          }
        );
      }
    );
  }

  emitTrustUpdate(data: any) {

    this.io.emit(
      "trust-update",
      data
    );
  }

  getIO() {
    return this.io;
  }
}