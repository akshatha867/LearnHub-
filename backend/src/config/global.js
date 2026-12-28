export const RESPONSE = {
  SUCCESS: {
    code: 200,
    message: "Everything worked as expected",
  },
  ERROR: {
    code: 500,
    message: "Something went wrong",
  },
  REQUIRED: {
    code: 201,
    message: "is required",
  },
  INVALID: {
    code: 300,
    message: " is invalid",
  },
  ALREADY_EXISTS: {
    code: 301,
    message: " already exists",
  },
  ACCESS_DENIED: {
    code: 404,
    message: "access denied",
  },
  NOT_FOUND: {
    code: 101,
    message: "not found",
  },
  ALL_FIELDS: {
    code: 204,
    message: "Please fill all fields",
  },
  MULTER_ERROR: {
    code: 205,
    message: "File upload error",
  },
};
