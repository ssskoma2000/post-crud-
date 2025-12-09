const mongoose = require('../database')

const postSchema = new mongoose.Schema({
    title: String,
    description: String,
    author: String
})

module.exports = mongoose.model('Post', postSchema)
