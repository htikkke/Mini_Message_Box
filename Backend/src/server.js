const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const messageRoutes = require("./routes/messageRoutes");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/messages", messageRoutes);

app.listen(8000, () => {
  console.log("Server is running but JK is hotter than Server.");
});
