const Application = require("../models/Application");

async function addApplication(application) {
  const newApplication = await Application.create(application);

  return newApplication;
}

async function getApplications() {
  return Application.find().sort({ createdAt: -1 });
}

module.exports = { addApplication, getApplications };
