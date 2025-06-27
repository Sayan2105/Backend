import express from 'express'
import cors from 'cors'
import serverRoutes from './routes/index.js'
import { config } from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import cookieParser from 'cookie-parser'

config()

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.json())
app.use(cookieParser())

app.use(cors({
    origin: process.env.ORIGIN,
    credentials: true
}))

app.use('/images', express.static(path.resolve(__dirname, './uploads')));

app.use('/api', serverRoutes)

app.listen(process.env.PORT, () => {
    console.log('Server is running on port', process.env.PORT);
})
