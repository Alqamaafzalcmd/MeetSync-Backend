import express from "express";
import { createServer } from "node:http";
import mongoose from "mongoose";
import "dotenv/config";
import { connectSocket } from "./src/controllers/socketManager.js";
import authRouter from "./src/routes/users.routes.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
const server = createServer(app);
const io = connectSocket(server);

app.set("port", process.env.PORT || 8080);

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json({ limit: "4kb" }));
app.use(express.urlencoded({ limit: "4kb", extended: true }));
app.use(cookieParser());

app.use("/auth", authRouter);

app.get("/", (req, res) => {
  console.log("In root path");
  return res.send("welcome to root path");
});

async function main() {
  // console.log(process.env.MONGO_URL);
  await mongoose.connect(process.env.MONGO_URL);
}

main()
  .then(() => {
    console.log("Database Connection Successfull ✅✅✅");
  })
  .catch(() => {
    console.log("Database Connection Failed ❌❌❌");
  });

io.on('connection', (socket) => {
  console.log("a user is connected ...");
  // socket.on('disconnect', () => {
  //   console.log('user is disconnected ...');
  // })
});


const startServer = async () => {
  server.listen(app.get("port"), () => {
    console.log("Listening on port 8080 ...");
  });
};

startServer();
