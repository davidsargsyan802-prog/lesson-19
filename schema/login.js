const Joi = require('joi');

const loginSchema = Joi.object({
    email : Joi.string().email({
        minDomainSegments : 2,
        tlds : { allow : ['com', 'ru', 'net'] }
    }).required(),
    password : Joi.string().required(),
})

module.exports.loginSchema = loginSchema;