const logger = require('../utils/logger')

const errorHandler = (err, req, res, next)=>{
    logger.error(err.stack)
    res.status(err.status || 500).json({
        message: err.message || 'Internal error occured'
    })
}


module.exports = errorHandler;

