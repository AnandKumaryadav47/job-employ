const Joi = require('joi');

const jobValidationSchema = Joi.object({
    title: Joi.string().min(3).max(50).required().messages(),
    company: Joi.string().min(3).max(50).required().messages(),
    location: Joi.string().min(3).max(50).required().messages(),
    salary: Joi.number().integer().min(100000).max(1000000000).required().messages(),
    position: Joi.string().min(2).max(50).required().messages(),
    photo: Joi.string().optional(),
    userId: Joi.string().regex(/^[a-fA-F0-9]{24}$/).required()
});

const validateJob = (data) => jobValidationSchema.validate(data, { abortEarly: false });
module.exports = {validateJob};