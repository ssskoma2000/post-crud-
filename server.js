const express = require('express')
const mongoose = require('mongoose')
const userRoutes = require('./routes/users.routes')
const postRoutes = require('./routes/posts.routes')

const app = express()
app.use(express.json())

async function start() {
    mongoose.connect('mongodb://localhost:27017/dars37')
    console.log('*Connected to database')

    app.use('/users', userRoutes)
    app.use('/posts', postRoutes)

    app.listen(3000, () => console.log('*3000'))
}
start()
