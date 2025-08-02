
const Joi = require('joi');


const employValidationSchema = Joi.object({
    name: Joi.string().min(3).max(50).required().messages(),
    email: Joi.string().email().required().messages(),
    address: Joi.string().min(5).max(200).required().messages(),
    position: Joi.string().min(2).max(50).required().messages(),
    username: Joi.string().min(3).max(50).required().messages(),
    password: Joi.string().min(3).max(100).required().messages(),
    photo: Joi.string().optional(),
   

});

const validateEmploy = (data) => employValidationSchema.validate(data, { abortEarly: false });

module.exports = {
    validateEmploy,
};
