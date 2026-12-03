import express from "express";
import { createServer } from "node:http";
import mongoose from "mongoose";
import "dotenv/config";
import { connectSocket } from "./src/controllers/socketManager.js";
import authRouter from  "./src/routes/users.routes.js";
import cors from "cors";

const app = express();
const server = createServer(app);
const io = connectSocket(server);


app.set("port", process.env.PORT || 8080);
app.use(cors({ credentials: true }));
app.use(express.json());
app.use(express.urlencoded({extended: true }));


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

const start = async () => {
  server.listen(app.get("port"), () => {
    console.log("Listening on port 8080 ...");
  });
};

start();
