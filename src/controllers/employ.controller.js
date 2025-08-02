
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Employ = require('../models/employ.model');
const { validateEmploy } = require('../utils/validation');



// Create Employ
const createEmploy = async (req, res) => {
    try {
        const photopath = req.file ? req.file.originalname : null;
        const { name, email, address,  position, username, password } = req.body;

        

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        const employData = {
            name,
            email,
            address,
            position,
            username,
            password: hashedPassword, 
            photo: photopath,
        };

        const { error } = validateEmploy(employData);
        if (error) {
            return res.status(400).json({ message: 'Validation error', errors: error.details });
        }

        const newEmploy = new Employ(employData);
        await newEmploy.save();

         // return user info except password
         const { role, password: _, ...saved_data } = newEmploy._doc;

        res.status(201).json({ status: "success",data: [saved_data],message: 'User created successfully' });//user: newEmploy
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error creating user record' });
    }
};


// Get Employs
const getEmploy = async (req, res) => {
    try {
        const users = await Employ.findOne();
        //res.status(200).json(users);
        res.status(201).json({ status: "success",data: users  , message: 'User created successfully' });
        
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching user records' });
    }
};

//Update Employ
const updateEmploy = async (req, res) => {
    try {
        const { id } = req.params; 
        // const photopath = req.file ? req.file.filename : null;
        const { name,  email, address,   position, username, password } = req.body;

        const updateData = { name,  email, address,  position, username };

        if (password) {
            updateData.password = await bcrypt.hash(password, 10);
        }
        // if (photopath) {
        //     updateData.photo = photopath;
        // }

         const updatedEmploy = await Employ.findByIdAndUpdate(id, { $set: updateData }, { new: true });
       
        if (!updatedEmploy) {
            return res.status(404).json({ message: 'No auth to update other id' });
        }

        res.status(200).json({ status: "success", message: 'Employ updated successfully', employ: updatedEmploy });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error updating employ record', error: err.message });
    }
};

const deleteEmploy = async (req, res) => {
    try {
        const { id } = req.params;
    
        const employ = await Employ.findByIdAndDelete(id);

        if (!employ) {
            return res.status(404).json({ message: "No auth to delete other id" });
        }


        res.status(200).json({ status: "success", message: "Employ deleted successfully", employ });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error deleting employ record", error: err.message });
    }
};



module.exports = {
    createEmploy,
    getEmploy,
    updateEmploy,
    deleteEmploy
};
