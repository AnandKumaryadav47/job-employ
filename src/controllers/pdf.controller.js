
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const Job = require('../models/job.model');

const exportJobPdf = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).send('Job not found');
        }

        const doc = new PDFDocument();
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=job_${jobId}.pdf`);
        doc.pipe(res);

        doc.fontSize(18).text('Job Details', { align: 'center' }).moveDown();
        doc.fontSize(14).text(`Title: ${job.title}`);
        doc.fontSize(14).text(`Company: ${job.company}`);
        doc.fontSize(14).text(`Location: ${job.location}`);
        doc.text(`Salary: ${job.salary}`);
        doc.text(`Position: ${job.position}`);
        

        doc.moveDown();

        const imagePath = path.join(__dirname, '../uploads', job.photo);
        
        if (fs.existsSync(imagePath)) {
            doc.image(imagePath, {
                fit: [250, 250],  
                align: 'center'
            });
        } else {
            doc.fontSize(12).text('Image not found', { align: 'center' });
        }

        doc.end();
    } catch (error) {
        console.error(error);
        res.status(500).send('Error generating PDF');
    }
};

 module.exports = { exportJobPdf };
