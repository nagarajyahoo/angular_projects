
import RSocketWebSocketClient from "rsocket-websocket-client";

import {
  RSocketClient,
  JsonSerializer,
  IdentitySerializer,
  BufferEncoders
} from "rsocket-core";
import {Injectable, OnDestroy, OnInit, signal, WritableSignal} from '@angular/core';


export class MyRSocketClient {
  messages = signal<string[]>([]);
  private l_messages: string[] = [];

  constructor(messages: WritableSignal<string[]>) {
    this.messages = messages;
  }

  subscribe(): void {
    const client = new RSocketClient({
      serializers: {
        data: IdentitySerializer,
        metadata: IdentitySerializer,
      },

      setup: {
        keepAlive: 60000,
        lifetime: 180000,
        dataMimeType: "text/plain",
        metadataMimeType: "message/x.rsocket.routing.v0",
      },

      transport: new RSocketWebSocketClient(
        {
          url: "ws://localhost:8081/rsocket",
        }
      ),
    });


    client.connect().subscribe({
      onComplete: socket => {
        socket.requestStream({
          data: "{}",
          metadata: String.fromCharCode("stock.prices".length) + "stock.prices",
        })
          .subscribe({
            onSubscribe: subscription => {
              subscription.request(100);
            },

            onNext: payload => {
              console.log(payload);
              console.log("Received:", payload);
              this.l_messages.push(String(payload.data));
              this.messages.update((om) => [...om, String(payload.data)]);
            },

            onComplete: () => {
              console.log("Stream completed");
            },

            onError: error => {
              console.error(error);
            }
          });
      },

      onError: error => {
        console.error("Connection failed", error);
      },

      onSubscribe: cancel => {
        // optional
        console.log("subscribed...");
      }
    });
  }
}



