module.exports = function (application) {
  return {
    id: application.id,
    fullName: application.fullName,
    phoneNumber: application.phoneNumber,
    problemDescription: application.problemDescription,
    publishedAt: application.createdAt
      .toISOString()
      .split("T")[0]
      .replaceAll("-", "."),
  };
};
