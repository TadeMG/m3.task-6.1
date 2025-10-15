const express = require("express");
const {
  getApplications,
  addApplication,
} = require("../controllers/application");
const mapApplication = require("../helpers/mapApplication");

const router = express.Router({ mergeParams: true });

router.get("/", async (req, res) => {
  const applications = await getApplications();

  res.send(applications.map(mapApplication));
});

router.post("/", async (req, res) => {
  const newApplication = await addApplication({
    fullName: req.body.fullName,
    phoneNumber: req.body.phoneNumber,
    problemDescription: req.body.problemDescription,
  });

  res.send(newApplication);
});

module.exports = router;
