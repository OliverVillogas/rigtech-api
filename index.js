require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// Importar rutas
const userRoute = require("./routes/user.route.js");
const rigRoute = require("./routes/rig.route.js");
const commentRoute = require("./routes/comment.route.js");
const reactionRoute = require("./routes/reaction.route.js");
const postRoute = require("./routes/post.route.js");
const notificationRoute = require("./routes/notification.route.js");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Rutas
app.use("/api/users", userRoute);
app.use("/api/rigs", rigRoute);
app.use("/api/comments", commentRoute);
app.use("/api/reactions", reactionRoute);
app.use("/api/posts", postRoute);
app.use("/api/notifications", notificationRoute);

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to RigTech API",
    version: "1.0.0",
    endpoints: {
      users: "/api/users",
      rigs: "/api/rigs",
      comments: "/api/comments",
      reactions: "/api/reactions",
      posts: "/api/posts",
      notifications: "/api/notifications"
    }
  });
});

// Conexión a MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB (rigtech_db)");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
      console.log(" Access via: http://localhost:9000");
    });
  })
  .catch((error) => {
    console.log("Connection failed:", error.message);
  });