

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const { 
    createEmploy,  getEmploy, updateEmploy, deleteEmploy } = require('../controllers/employ.controller');



// Setup multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './src/uploads');
    },
    filename: (req, file, cb) => {
        const suffix = Date.now();
        cb(null, suffix + '-' + file.originalname);
    }
});
const upload = multer({ storage });

// Public Routes
router.post('/create', upload.single('photo'), createEmploy);


// Protected Routes
router.get('/',  getEmploy);
router.put('/:id',  upload.single('photo'), updateEmploy);
router.delete('/:id', deleteEmploy);

module.exports = router;
