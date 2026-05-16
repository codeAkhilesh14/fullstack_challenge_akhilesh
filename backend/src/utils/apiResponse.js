export const sendSuccess = (res, data = null, message = "Success", statusCode = 200) => {
  res.status(statusCode).json({ success: true, message, data });
};

export const createHttpError = (message, statusCode = 400) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};
