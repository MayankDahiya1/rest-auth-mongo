import { Request, Response, NextFunction } from 'express'
import AppError from '../utils/AppError.js'
import logger from '../utils/logger.js'

export default function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (err instanceof AppError) {
    logger.error(`[AppError] ${err.message}`)
    return res.status(err.statusCode).json({ error: err.message })
  }

  logger.error(`[Unhandled Error]`, err)
  return res.status(500).json({ error: 'Internal Server Error' })
}
