import express from 'express'
import cors from 'cors'
import serverRoutes from './routes/index.js'

const app = express()




 // hi my name is abichal 

app.use(cors())
app.use(express.json())
app.use('/images', express.static('uploads'));

// registering all the routes
app.use(serverRoutes)

app.listen(3000, () => {
    console.log('Server is connected');
})
