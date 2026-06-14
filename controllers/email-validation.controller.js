const { handleAsync } = require("../middlewares/async-handlers");
const _ = require("lodash");
const { throwAPIError, buildResponse } = require("../utils/response");
const { responseMessages, statusCodes } = require("../utils/constant");
const EmailServices = require("../services/EmailService.js");

const validateEmail = handleAsync(async (req, res) => {
  const { email } = req.body;

  if (_.isEmpty(email)) {
    throwAPIError(responseMessages.fieldIsRequired("Email"));
  }
  

  const payload = await EmailServices.validateEmailChain(email);

  return res
    .status(statusCodes.OK)
    .json(
      buildResponse(
        statusCodes.OK,
        "Email verified successfully",
        { ...payload },
        true,
      ),
    );
});

module.exports = {
  validateEmail,
};
