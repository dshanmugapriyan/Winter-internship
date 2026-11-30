const dns = require('node:dns')
const mongoose = require('mongoose')

dns.setServers(['1.1.1.1', '1.0.0.1'])

const connectDB = async () => {
    if (!process.env.MONGODB_URI) {
        throw new Error('MONGODB_URI is not set in Backend/.env')
    }

    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB connected')
}

module.exports = connectDB;