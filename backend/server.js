const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/lostfound")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Routes
app.use("/items", require("./routes/Items"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});