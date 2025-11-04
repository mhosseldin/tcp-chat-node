import { createInterface } from "node:readline/promises";
import { createConnection } from "net";

const port = 3008;
const host = "127.0.0.1";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const clearLine = (dir) =>
  new Promise((resolve) => process.stdout.clearLine(dir, resolve));

const moveCursor = (dx, dy) =>
  new Promise((resolve) => process.stdout.moveCursor(dx, dy, resolve));

let id;

const socket = createConnection({ host, port }, async () => {
  console.log("Connected to the server successfully!");

  const ask = async () => {
    const msg = await rl.question("Enter a message > ");
    await moveCursor(0, -1);
    await clearLine(0);
    socket.write(`user-${id}: ${msg}`);
  };

  socket.on("data", async (data) => {
    const text = data.toString("utf-8");

    console.log();
    await moveCursor(0, -1);
    await clearLine(0);

    if (text.startsWith("id-")) {
      id = text.substring(3);
      console.log(`Your id is ${id}!`);
    } else {
      console.log(text);
    }

    ask();
  });

  ask();
});
