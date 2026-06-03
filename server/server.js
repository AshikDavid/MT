const cors = require("cors")
const dotenv = require("dotenv")
const express = require("express")
const connectDB = require("./config/db.js")
const authRoutes = require("./routes/authRoutes.js")
const productRoutes = require("./routes/productRoutes.js")
const userRoutes = require("./routes/userRoutes.js")

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

connectDB();

app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173"
    })
);
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Api is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
