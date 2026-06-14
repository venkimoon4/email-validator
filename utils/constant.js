const statusCodes = {
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,

  FOUND: 302,
  NOT_MODIFIED: 304,

  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 402,
  NOT_FOUND: 404,
  NOT_ACCEPTABLE: 406,
  REQUEST_TIMEOUT: 408,
  UNSUPPORTED_MEDIA_TYPE: 415,
  TOO_MANY_REQUESTS: 429,

  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

const responseMessages = {
  fieldIsRequired: (field) => `${field} is required`,
  fieldIsMissing: (field) => `${field} is missing`,
  fieldIsInvalid: (field) => `${field} is invalid`,
  fieldNotFound: (field) => `${field} not found`,
  fieldDataTypeIsInvalid: (field, dataType) =>
    `${field} data type must be ${dataType}`,
};

module.exports = {
  statusCodes,
  responseMessages,
};
