const express = require('express');
const router = express.Router();
const multer = require('multer');

const{createJob, getJob, updateJob, deleteJob} =require('../controllers/job.controller');

const{exportJobPdf} =require('../controllers/pdf.controller');

const {loginEmploy, verifyToken} = require('../auth.js');





// Setup multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './src/uploads');
    },
    filename: (req, file, cb) => {
        //const suffix = Date.now();
        cb(null, file.originalname);
    }
});
const upload = multer({ storage });


router.post('/create', upload.single('photo'), createJob);
router.post('/login', loginEmploy);
router.get('/',verifyToken, getJob);
router.put('/:id',verifyToken, upload.single('photo'), updateJob);
router.delete('/:id',verifyToken, deleteJob);


//router.get('/generate-pdf/:jobId', upload.single('photo'), generateJobPDF);
router.get('/export-pdf/:id', exportJobPdf);




module.exports = router;

