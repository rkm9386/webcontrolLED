const WebSocket = require('ws');
const express = require('express');

const app = express();
const wss = new WebSocket.Server({ noServer: true });

let espSocket = null;

wss.on('connection', (ws) => {
  ws.on('message', message => {
    message = message.toString();
    console.log('Received:', message);

    if (message === "ESP") {
      espSocket = ws; // Save the ESP connection
    } else {
      // Message from browser → send to ESP
      if (espSocket && espSocket.readyState === WebSocket.OPEN) {
        espSocket.send(message);
      }
    }
  });
});

const server = app.listen(3000, () => {
  console.log("Server listening on port 3000");
});

server.on('upgrade', (request, socket, head) => {
  wss.handleUpgrade(request, socket, head, ws => {
    wss.emit('connection', ws, request);
  });
});
