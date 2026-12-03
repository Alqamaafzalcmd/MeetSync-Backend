import "dotenv/config";
import jwt from "jsonwebtoken";

export default function createSecretToken(id) {
  if (!process.env.TOKEN_KEY) {
    throw new Error("TOKEN_KEY must be set in the environment.");
  }

  return jwt.sign({ id }, process.env.TOKEN_KEY, { expiresIn: "1d" });
}
