require("dotenv").config(); // load the variable from .env
const express = require("express"); // Web server နဲ့ routes တွေ တည်ဆောက်ဖို့ Express framework ကို ခေါ်ယူခြင်း
const cors = require("cors"); // Frontend (ဥပမာ localhost:5173) ကနေ Backend API ကို cross-origin request ခေါ်လို့ရအောင် ခွင့်ပြုခြင်း
const cookieParser = require("cookie-parser"); // Request ထဲက cookies (ဥပမာ JWT token cookie) တွေကို ဖတ်ပြီး req.cookies ထဲ ထည့်ပေးခြင်း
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
app.use(cookieParser());

app.use("/auth", authRoutes);
app.use("/messages", messageRoutes);

app.listen(8000, () => {
  console.log("Server is running but JK is hotter than Server.");
});
