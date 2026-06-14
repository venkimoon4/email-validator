const { statusCodes } = require("./constant");
const _ = require("lodash");

const throwAPIError = (
  message = "Something went wrong",
  statusCode = statusCodes.BAD_REQUEST,
  customCode = statusCodes.BAD_REQUEST,
) => {
  const error = new Error(message);
  error.level = "info";
  error.statusCode = statusCode;
  error.customCode = customCode;
  throw error;
};

const handleErrorMsg = (error) => {
  return error?.level === "info" ? error?.message : "Something went wrong";
};

const buildResponse = (code, message, response, status) => {
  if (!_.isInteger(code)) {
    throw new Error("Code is Required");
  }
  if (_.isEmpty(message)) {
    throw new Error("Message is Required");
  }
  if (_.isEmpty(response) || !_.isObject(response)) {
    throw new Error("Response is Required");
  }
  if (![true, false].includes(status)) {
    throw new Error("Status is Required");
  }
  return { code, message, response, status };
};

const globalErrorHandler = (error, req, res, next) => {
  const message = handleErrorMsg(error);
  return res
    .status(error?.statusCode || statusCodes.INTERNAL_SERVER_ERROR)
    .json(
      buildResponse(
        error?.customCode || statusCodes.INTERNAL_SERVER_ERROR,
        message,
        { message: error.message },
        false,
      ),
    );
};

module.exports = {
  throwAPIError,
  handleErrorMsg,
  buildResponse,
  globalErrorHandler,
};