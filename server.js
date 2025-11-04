const { createServer, createConnection } = require("net");
const { Readline } = require("readline/promises");

const port = 3008;
const host = "127.0.0.1";
const server = createServer();

const clients = [];

server.on("connection", (socket) => {
  console.log("A connection has been formed.");
  const clientId = clients.length + 1;
  socket.write(`id-${clientId}`);

  clients.map((client) => {
    if (client !== socket) client.write(`\nUser ${clientId} has joined!`);
  });

  socket.on("data", (data) => {
    const dataString = data.toString("utf-8");

    const [prefix, msg] = dataString.split(": ");
    const id = prefix.split("-")[1];

    clients.map((client) => {
      client.write(`> User ${id}: ${msg}`);
    });
  });

  socket.on("end", () => {
    clients.map((client) => {
      if (client !== socket) client.write(`User ${clientId} left!`);
    });
  });

  socket.on("error", (err) => {
    console.error("Socket error:", err.message);
  });
  clients.push(socket);
});

server.listen(port, host, () => {
  console.log("Opened server on ", server.address());
});
