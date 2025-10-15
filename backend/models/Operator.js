const mongoose = require("mongoose");

const OperatorSchema = mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});

const Operator = mongoose.model("Operator", OperatorSchema);

module.exports = Operator;
