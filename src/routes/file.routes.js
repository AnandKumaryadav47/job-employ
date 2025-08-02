const express = require('express');
const router = express.Router();


const{ writes, reads, renameFileController} =require('../controllers/file.controller');



router.post('/write', writes);
router.get('/read', reads);
router.put('/rename',renameFileController)


module.exports = router;


