const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

app.use("/", require("./routes"));

mongoose
  .connect("mongodb://127.0.0.1:27017/exercise-chat-nodejs")
  .then(() => {
    console.log("Connect database success");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((error) => {
    console.log("Connect database failed");
    console.log(error.message);
  });