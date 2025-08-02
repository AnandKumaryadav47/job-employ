const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const employSchema = new Schema({
    name: { type: String, required: false },
    email: { type: String, required: false, unique: true },
    address: { type: String, required: false },
    position:{ type: String, required: false },
    username:{ type: String, required: false },
    password:{ type: String, required: false },
    photo: { type: String },
   
});


const Employ = mongoose.model('Employ', employSchema );

module.exports = Employ;