const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const jobSchema = new Schema({
    title:{type: String, required: true},
    company:{type: String, required: true},
    location:{type: String, required: true},
    salary:{type: Number, required: true},
    position:{type: String, required: true},
    photo: { type: String },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Employ' }

});

const Job = mongoose.model('Job', jobSchema);
module.exports = Job;