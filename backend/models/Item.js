const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
  title: String,
  description: String,
  type: String,   // Lost or Found
  contact: String
});

module.exports = mongoose.model("Item", ItemSchema);