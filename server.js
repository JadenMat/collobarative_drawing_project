import express from "express";
import http from "http";
import { Server } from "socket.io";

const PORT = 3000;

const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static("public"));

io.on("connection", (socket) => {
    console.log("User connected:" + socket.id);

    socket.on("draw", (data)  => {
        socket.broadcast.emit("draw", data);
    })

    socket.on("disconnect", ()=> {
        console.log("User disconnected:" + socket.id)
    });
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});