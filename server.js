const express = require('express');
const app = express();
const dbs = require('./src/config/db');     
const dots = require('dotenv').config();


// dbs();
// dots();

const bodyParser = require('body-parser');
app.use(bodyParser.json());
//app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.urlencoded({ extended: true })); 
const PORT = process.env.PORT || 4100;

const userRoutes = require('./src/routes/employ.routes');
app.use('/user', userRoutes);

const adminRoutes =require('./src/routes/job.routes');
app.use('/job', adminRoutes);

const fileRoutes =require('./src/routes/file.routes');
app.use('/file', fileRoutes);

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
});


