
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

let users = {};
let topResults = [];
let history = [];
let buzzerLocked = false;
let firstBuzzAt = null;

io.on("connection", (socket) => {
  console.log("connected:", socket.id);

  socket.on("register", (name) => {
    users[socket.id] = name || "Player";
    io.emit("userList", Object.values(users));
  });

  socket.on("buzz", () => {
    if (buzzerLocked) return;
    if (topResults.find(r => r.socketId === socket.id)) return;

    const name = users[socket.id] || "Player";
    const timestamp = new Date().toISOString();

    if (topResults.length < 10) {
      const entry = { name, timestamp, socketId: socket.id };
      topResults.push(entry);

      if (!firstBuzzAt) firstBuzzAt = timestamp;
      io.emit("newResult", entry);
      io.emit("top3", topResults);

      if (topResults.length === 1) {
        io.emit("firstBuzz", { firstBuzzAt });
      }

      if (topResults.length >= 10) {
        buzzerLocked = true;
        history.push({
          capturedAt: new Date().toISOString(),
          results: [...topResults],
        });
        io.emit("lockBuzzer");
        io.emit("history", history);
      }
    }
  });

  socket.on("requestState", () => {
    socket.emit("top3", topResults);
    socket.emit("history", history);
    socket.emit("userList", Object.values(users));
    if (firstBuzzAt) socket.emit("firstBuzz", { firstBuzzAt });
    if (buzzerLocked) socket.emit("lockBuzzer");
  });

  socket.on("reset", () => {
  // Before clearing, save current topResults if any to history
  if (topResults.length > 0) {
    history.push({
      capturedAt: new Date().toISOString(),
      results: [...topResults],
    });
    io.emit("history", history);  // update all clients with new history
  }

  topResults = [];
  buzzerLocked = false;
  firstBuzzAt = null;
  io.emit("reset");
  io.emit("top3", topResults);
});


  socket.on("disconnect", () => {
    delete users[socket.id];
    io.emit("userList", Object.values(users));
  });
});
app.get("/download-history", (req, res) => {
  res.setHeader("Content-Disposition", "attachment; filename=history.json");
  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(history, null, 2));
});


const PORT = 3000;
server.listen(PORT, () => console.log(`Server running: http://localhost:${PORT}`));
