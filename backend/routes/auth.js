const express = require("express");
const { login } = require("../controllers/operator");

const router = express.Router({ mergeParams: true });

router.post("/login", async (req, res) => {
  try {
    const { operator, token } = await login(req.body.email, req.body.password);

    res
      .cookie("token", token, { httpOnly: true })
      .send({ error: null, operator: operator });
  } catch (e) {
    res.send({ error: e.message || "Unknown error" });
  }
});

router.post("/logout", (req, res) => {
  res.cookie("token", "", { httpOnly: true }).send({});
});

module.exports = router;
