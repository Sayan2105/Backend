import express from 'express'
import cors from 'cors'
import serverRoutes from './routes/index.js'
import { config } from 'dotenv'

config()

const app = express()

app.use(cors({
    origin: process.env.ORIGIN
}))

app.use(express.json())
app.use('/images', express.static('uploads'));

app.use('/api', serverRoutes)

app.listen(process.env.PORT, () => {
    console.log('Server is connected');
})
