const jwt=  require("jsonwebtoken")
const User = require("../models/User.js")


const getUserFromToken = async (req) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  return User.findById(decoded.id).select("-password");
};

export const getMe = async (req, res) => {
  try {
    const user = await getUserFromToken(req);

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    return res.json(user);
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export const updateMe = async (req, res) => {
  try {
    const user = await getUserFromToken(req);

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { name, address } = req.body;

    if (name !== undefined) user.name = name;
    if (address !== undefined) {
      user.address = {
        street: address.street || "",
        city: address.city || "",
        state: address.state || "",
        pincode: address.pincode || ""
      };
    }

    const updatedUser = await user.save();
    return res.json(updatedUser);
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
