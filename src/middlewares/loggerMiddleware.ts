import type { NextFunction, Request, Response } from "express";

const loggerMiddleware = (request: Request, response: Response, next: NextFunction) => {
  console.log(`${request.method} - ${request.url}`);
  response.status(200);
  next();
};

export default loggerMiddleware;