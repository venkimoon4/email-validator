const express = require("express");
const { validateEmail } = require("../controllers/email-validation.controller");
const router = express();

router.post("/v1/validate-email", validateEmail);

module.exports = router;
