require('dotenv').config()
const mongoose = require('mongoose')
const logger = require('../src/utils/logger')

const app = express()


mongoose
    .connect(process.env.MONGODB_URL)
    .then(()=> logger.info('connected to mongodb'))
    .catch(e=>logger.error('Mongo connection error',e))

//middleware

app.use()

