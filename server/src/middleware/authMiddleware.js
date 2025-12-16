// import jwt from "jsonwebtoken";

// const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

// export default function authMiddleware(req, res, next) {
//   const authHeader = req.headers.authorization || "";
//   const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
//   if (!token) return res.status(401).json({ message: "No token" });

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch (err) {
//     return res.status(401).json({ success: false, message: "Invalid token" });
//   }
// }

import jwt from "jsonwebtoken";
import User from "../models/User.js";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

export default async function authMiddleware(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token" });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    // req.user = await User.findById(decoded.id).select("-password");

    // if (!req.user) {
    //   return res.status(401).json({ message: "User not found" });
    // }
    req.user = { id: decoded.id };   // VERY IMPORTANT

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}
