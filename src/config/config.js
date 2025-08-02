// module.exports = {
//     PORT: 4100,
//     MONGODB_URL_LOCAL: 'mongodb://localhost:27017/employDB'
// };

const dotenv =require('dotenv');

dotenv.config();

const config ={
    PORT: process.env.PORT,
    mongoURL:process.env.MONGODB_URL_LOCAL,
    SECRET_KEY:process.env.asdfghjkl

}

module.exports = config;