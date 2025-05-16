import express from 'express'
import cors from 'cors'
import serverRoutes from './routes/serverRoutes.js'

const app = express()


app.use(cors())
app.use(express.json())
app.use('/images', express.static('uploads'));

// registering all the routes
app.use(serverRoutes)

app.listen(3000, () => {
    console.log('Server is connected');
})