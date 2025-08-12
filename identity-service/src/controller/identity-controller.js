



const logger = require('../utils/logger')
const {validationRegistration} = require('../utils/validation')
const generateToken = require("../utils/generateToken");
// registration

const Registration = async(req,res)=>{
    logger.info('Registration endpoint hit...')
    try {
        //validate the schema
        const {error} = validationRegistration(req.body)
        if (error) {
            logger.warn('Validation error', error.details[0].message)
            return res.status(400).json({
                sucess: false,
                message: error.details[0].message,
            })
        }
        const {email, password, username} = req.body
        let user  = await User.findOne({ $or : [{email} , {username}]});
        if(user){
            logger.warn("user already exists")
        }

        user = new User({username, email, password})
        await user.save()
        logger.warn("User saved successfully.", user._id)

        const {accessToken , refreshToken} = await generateToken(user)
        res.status(201).json({
            sucess: true,
            message : "User Register sucessfully",
            accessToken,
            refreshToken
        })
    }

    catch(err){
        logger.error("Registration error occured", err)
        res.status(500).json({
            sucess: false,
            message: "Internal server eroor"
        })
    }
}


// user login



//refresh token


//logout

module.exports = {
    Registration
}