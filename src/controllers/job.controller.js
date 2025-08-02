const Job =require('../models/job.model');
const {validateJob} = require('../utils/job.validation');
const { writeFile, readFile, renameFile } = require("../filesystem");



//createjob

const createJob = async (req, res) => {
    try {
        const photopath = req.file ? req.file.originalname : null;
        const { title, company, location, salary, position, userId } = req.body;

        const jobData = { title, company, location, salary, position,photo: photopath , userId };

        const { error } = validateJob(jobData);
        if (error) {
            return res.status(400).json({ message: 'Validation error', errors: error.details });
        }

        const newJob = new Job(jobData);
        await newJob.save();

        res.status(201).json({status: "success", message: 'Job created successfully', job: newJob });
    } catch (err) {
        console.error("Error creating job:", err);
        res.status(500).json({ message: 'Error creating job data', error: err.message });
    }
};

const getJob = async(req, res) => {
    try{
        const sed= await Job.find().populate('userId');
        //res.status(200).json(sed);
        res.status(201).json({ status: "success",data: sed ,message: 'User created successfully' });

    }catch(err){
        console.error("Error fetching job:", err);
        res.status(500).json({ message: 'Error fetchin job data', error: err.message });
    }
};



const updateJob = async (req, res) => {
    try {
        const photopath = req.file ? req.file.originalname : null;
        const { id } = req.params; // Get job ID from route parameter
        const { title, company, location, salary, position, userId } = req.body;

        const jobData = { title, company, location, salary, position, userId };

        // Find and update the job by ID
        const updatedJob = await Job.findByIdAndUpdate(
            id, 
            { $set: jobData }, 
            { new: true } // Return the updated document
        );

        if (!updatedJob) {
            return res.status(404).json({ message: 'Job not found' });
        }

        res.status(200).json({ status: "success", message: 'Job updated successfully', job: updatedJob });
    } catch (err) {
        console.error("Error updating job:", err);
        res.status(500).json({ message: 'Error updating job data', error: err.message });
    }
};

const deleteJob =async (req, res) => {
    try{
        
        const { id } = req.params;  
        const deletedJob = await Job.findByIdAndDelete(id);

        if (!deletedJob) {
            return res.status(404).json({ message: 'Job not found' });
        }

        res.status(200).json({ status: "success", message: "Employ deleted successfully", Job });
    }catch(err){
        console.error("Error deleted job:", err);
        res.status(500).json({ message: 'Error deleting job data', error: err.message });
    }
};

// const writes =  async (req, res) => {
//     const { content } = req.body;
//     console.log("Write perform :", content);
  
//     try {
//       const result = await writeFile(content);
//       res.send({ message: result });
//     } catch (err) {
//       res.status(500).send({ error: err });
//     }
//   };

//   const reads = async (req, res) => {
//     try {
//       const data = await readFile();
//       res.send({ data });
//     } catch (err) {
//       res.status(500).send({ error: err });
//     }
//   };

//   const renameFileController = async (req, res) => {
//     try {
//       const { oldname, newname } = req.body;
  
//       if (!oldname || !newname) {
//         return res.status(400).json({ status: "error", message: "Old name and new name are required" });
//       }
  
//       const result = await renameFile(oldname, newname);
//       res.status(200).json(result);
//     } catch (error) {
//       res.status(500).json({ status: "error", message: error });
//     }
//   };
  


//   const renames = async(req, res) => {
//     try{
//         const data = await renameFile();
//         res.send({ data});
//     }catch(err){
//         res.status(500).send({error: err});
//     }
//   }






module.exports ={
    
createJob,
getJob,
updateJob,
deleteJob,

};


