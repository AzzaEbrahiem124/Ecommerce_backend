const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth.routes");

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

connectDB();
app.get("/", (req, res) => {
    res.send("Server is running ");
});

app.listen(5000, () => {
    console.log("Server started on port 5000");
});






