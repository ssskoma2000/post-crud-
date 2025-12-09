const mongoose = require('../database')

const userSchema = new mongoose.Schema({
    name: String,
    age: Number,
    phone: Number,
    password: String
})

module.exports = mongoose.model('User', userSchema)
