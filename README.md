# Simple Node.js TCP Chat Application

This project implements a basic, multi-client chat application using Node.js's built-in `net` module for TCP socket communication. It consists of a server (`server.js`) that manages connections and broadcasts messages, and a client (`client.js`) that handles user input and displays incoming messages.

## Prerequisites

- Node.js (version 14 or higher is recommended)

## Setup

1.  **Save the files:** Ensure you have both `server.js` and `client.js` saved in the same directory.
2.  **No dependencies:** This project uses only core Node.js modules, so no `npm install` is required.

## Usage

### 1. Start the Server

Open a terminal and run the server file:

```bash
node server.js
```

The server will start listening on `127.0.0.1:3008` and output:

```
Opened server on { address: '127.0.0.1', family: 'IPv4', port: 3008 }
```

### 2. Start the Clients

Open one or more **separate** terminal windows and run the client file in each:

```bash
node client.js
```

Each client will connect to the server and receive a unique ID. You can then start typing messages.

**Example Client Output:**

```
Connected to the server successfully!
Your id is 1!
Enter a message >
```

### 3. Messaging

- Type your message and press Enter.
- The server will broadcast your message to all other connected clients.
- The message format displayed to other users is `> User [ID]: [Message]`.

### Code Overview

#### `server.js`

- Uses `net.createServer()` to listen for incoming TCP connections on `127.0.0.1:3008`.
- Maintains an array of connected `clients`.
- Assigns a unique `id` to each new connection and sends it back to the client.
- Handles `data` events to receive messages, parses the user ID and message content, and broadcasts it to all other clients.
- Handles `end` events to notify other clients when a user disconnects.

#### `client.js`

- Uses `net.createConnection()` to establish a connection to the server.
- Uses `node:readline/promises` to create an interactive command-line interface for user input.
- Includes utility functions (`clearLine`, `moveCursor`) to manage the terminal display, allowing for a clean input prompt that is not interrupted by incoming messages.
- Handles incoming `data` from the server to set its unique ID or display broadcasted messages.
- Sends user input to the server in the format `user-[ID]: [message]`.

---

## 📚 Attribution

This project is based on the "Understanding Networking" section of Joseph Heidari's **Understanding Node.js: Core Concepts** course.

I followed along with his instructions and refined/debugged the code for my own practice and learning.
