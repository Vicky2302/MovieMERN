import { validationResult } from "express-validator";

export const validate = (req, _res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  return next({
    statusCode: 400,
    message: "Validation failed",
    details: result.array(),
  });
};
