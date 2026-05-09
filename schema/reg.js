const Joi = require('joi');

const regSchema = Joi.object({
    name : Joi.string().alphanum().min(4).max(9).required(),
    age : Joi.number().min(18).max(65),
    email : Joi.string().email({
        minDomainSegments : 2,
        tlds : { allow : ['com', 'ru', 'net'] }
    }).required(),
    password : Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{4,9}$')),
    repeat_password : Joi.any().valid(Joi.ref('password')).required(),
})

module.exports.regSchema = regSchema;