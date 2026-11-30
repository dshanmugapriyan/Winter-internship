require('dotenv').config()

const express = require('express')
const connectDB = require('./config/db')
const app = express()

app.use(express.json()) //accessing data from req it will convert raw data into json format
app.use('/tasks', require('./Router/taskRoutes'))

app.get('/', (req, res) => {
    res.send("Get api working")
})

app.get('/api', (req, res) => {
    res.send("Get api working")
})

connectDB()
    .then(() => {
        app.listen(3000, () => {
            console.log('server running on 3000')
        })
    })
    .catch(error => {
        console.error('Failed to start server:', error)
        process.exitCode = 1
    })