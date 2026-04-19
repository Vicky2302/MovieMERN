export const notFound = (_req, _res, next) => {
  next({ statusCode: 404, message: "Route not found" });
};

export const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    message: err.message || "Internal server error",
    details: err.details || undefined,
  });
};
