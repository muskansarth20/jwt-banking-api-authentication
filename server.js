require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/auth");

const app = express();
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Protected Route (Banking Example)
app.get("/api/account", authMiddleware, (req, res) => {
    res.json({
        message: "Access granted to bank account",
        user: req.user
    });
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.listen(3000, () => console.log("Server running on port 3000"));