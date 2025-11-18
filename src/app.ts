import express from 'express'
import cors from 'cors'
import healthRouter from './routes/health.js'
import errorHandler from './middlewares/errorHandler.js'

const app = express()

app.use(express.json())
app.use(cors())

// Routes
app.use('/health', healthRouter)

// Must be last middleware
app.use(errorHandler)

export default app
