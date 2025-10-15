const Operator = require("../models/Operator");
const { generate } = require("../helpers/token");

async function login(email, password) {
  const operator = await Operator.findOne({ email });

  if (!operator) {
    throw new Error("Оператор не найден");
  }

  const isPasswordMatch = password === operator.password;

  if (!isPasswordMatch) {
    throw new Error("Неверно введен пароль");
  }

  const token = generate({ id: operator._id });

  return { token, operator };
}

module.exports = {
  login,
};
