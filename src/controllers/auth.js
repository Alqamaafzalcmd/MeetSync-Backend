import User from "../models/user.model.js";
import createSecretToken from "../utils/secretToken.js";
import bcrypt, { hash } from "bcrypt";
import jwt from "jsonwebtoken";
import httpStatus from "http-status";

const tokenCookieOptions = {
  httpOnly: true,
  secure: process.env.DEV_ENV === "production",
  sameSite: "lax",
  expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
  path: "/",
};

const signup = async (req, res) => {
  const { name, username, email, password } = req.body;

  if (!password || !username || !name || !email) {
    return res
      .status(400)
      .send({ message: "email, password and username are required" });
  }

  try {
    const user = await User.findOne({ username });
    if (user) {
      return res
        .status(httpStatus.FOUND)
        .json({ success: false, message: "User already exist !!!" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name: name,
      username: username,
      password: hashPassword,
    });

    await newUser.save();

    const token = createSecretToken(newUser._id);

    //   newUser.token = token;
    //   await newUser.save();

    res.cookie("token", token, tokenCookieOptions);

    //   req.flash("success", `Welcome ${newUser.username} to NexTrade`);

    return res
      .status(201)
      .send({ message: "User signed in successfully", success: true, newUser });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({ message: "Something went wrong !!!" });
  }
};

const login = async (req, res) => {
  const { username_email, password } = req.body;
  console.log("login request ....");

  if (!password || !username_email) {
    return res.status(400).json({
      message: "Username/email and password are required",
    });
  }

  try {
    const user = await User.findOne({
      $or: [{ username: username_email }, { email: username_email }],
    });

    console.log(user);

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res
        .status(httpStatus.NOT_FOUND)
        .json({ message: "incorrect username or password" });
    }

    const token = await createSecretToken(user.id);
    res.cookie("token", token, tokenCookieOptions);

    console.log(res.getHeader("Set-Cookie"));

    // req.flash("success", "user logged in successfully");
    return res
      .status(200)
      .json({ message: "user logged in successfully", success: true, user });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Something went wrong !!!" });
  }
};

const logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });

  res.json({ success: true, message: "Successfully logout" });
};

const getUser = async (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res
      .status(httpStatus.UNAUTHORIZED)
      .json({ success: false, message: "Unauthorized access !!!" });
  }

  try {
    const data = jwt.verify(token, process.env.TOKEN_KEY);
    const user = await User.findById(data.id);

    if (!user) {
      return res
        .status(401)
        .json({ status: false, message: "user not found !!!" });
    }
    // console.log(user);
    // console.log("returning user ....");
    res.send(user);
  } catch (err) {
    return res
      .status(httpStatus.NOT_FOUND)
      .json({ message: "something went wrong", status: false });
  }
};

export { login, signup, logout, getUser };
