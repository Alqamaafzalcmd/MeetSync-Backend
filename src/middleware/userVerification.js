import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import httpStatus from "http-status";

const authenticateUser = async (req, res, next) => {
  //console.log("in authenticate Middleware");
  const token = req.cookies.token;

  if (!token) {
    return res
      .status(httpStatus.UNAUTHORIZED)
      .json({ success: false, message: "Unauthorized access !!!" });
  }

   try {
     const data = jwt.verify(token, process.env.TOKEN_KEY);
    //  console.log(data); data.id -> it will give id of user with which token was created earlier 

     const user = await User.findById(data.id);

     if (!user) {
       return res.status(401).json({ status: false });
     }

     req.user = user; // store user for next middleware/route
     next();
   } catch (err) {
     console.log(err.message);
     return res.status(httpStatus.UNAUTHORIZED).json({message:"something went wrong", status:false });
   }

};

export default authenticateUser;
