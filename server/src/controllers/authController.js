import User from "../models/User.js";
// // import bcrypt from "bcrypt";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

 export const register = async (req, res) => {
  //  console.log("REGISTER HIT"); // <- Add this
   try {
     const { name, email, password } = req.body;
     if (!email || !password) return res.status(400).json({ msg: "Missing" });

     const exists = await User.findOne({ email });
     if (exists) return res.status(400).json({ msg: "Email in use" });

     const hash = await bcrypt.hash(password, 10);
     const user = await User.create({ name, email, password: hash });
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });

    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email }});
 } catch (err) { res.status(500).json({ error: err.message }); }
};

// export const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//      if (!email || !password) return res.status(400).json({ message: "Missing email/password" });

//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ msg: "Invalid credentials" });

//     const ok = await bcrypt.compare(password, user.password);
//     if (!ok) return res.status(400).json({ msg: "Invalid credentials" });

//     const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });
//     res.json({ token, user: { id: user._id, name: user.name, email: user.email }});
//   } catch (err) { res.status(500).json({ error: err.message }); }
// };

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  // const isMatch = await user.matchPassword(password);
  // if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ msg: "Invalid credentials" });

  const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });

  res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
};


export const getMe = async (req, res) => {
  try {
    // authMiddleware will set req.user = { id }
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json(user);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
