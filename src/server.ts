import mongoose from 'mongoose'
import dotenv from 'dotenv'
import app from './app.js'
import logger from './utils/logger.js'

dotenv.config()

const start = async () => {
  try {
    let mongoUri = process.env.MONGO_URI as string
    await mongoose.connect(mongoUri)
    logger.info('Connected to MongoDB')

    const port = Number(process.env.PORT) || 4000
    app.listen(port, () => {
      logger.info(`Server running on http://localhost:${port}`)
    })
  } catch (err: any) {
    logger.error('Startup error', err)
    process.exit(1)
  }
}

start()
