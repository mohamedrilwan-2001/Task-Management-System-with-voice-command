const ws = new WebSocket("wss://your-websocket-server");

export const sendMessage = (message) => {
  ws.send(JSON.stringify(message));
};

export const subscribe = (callback) => {
  ws.onmessage = (event) => callback(JSON.parse(event.data));
};