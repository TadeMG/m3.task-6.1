const Operator = require("../models/Operator");
const { verify } = require("../helpers/token");

module.exports = async function (req, res, next) {
  const tokenData = verify(req.cookies.token);

  const operator = await Operator.findOne({ _id: tokenData.id });

  if (!operator) {
    res.send({ error: "Authenticated operator not found" });

    return;
  }

  req.operator = operator;

  next();
};
