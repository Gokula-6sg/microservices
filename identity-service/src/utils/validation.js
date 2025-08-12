const Joi = require('joi');

const validateRegistration = (data)=>{
    const schema = Joi.object({
        username: Joi.string().min(4).max(255).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
    })


    return schema.validate(data)
}


module.exports = validateRegistration;