export const notFoundMiddleware = (req, _res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

export const errorMiddleware = (error, _req, res, _next) => {
  const statusCode = error.statusCode || res.statusCode || 500;
  const isProduction = process.env.NODE_ENV === "production";

  res.status(statusCode).json({
    success: false,
    message: error.message || "Server error",
    stack: isProduction ? undefined : error.stack
  });
};
