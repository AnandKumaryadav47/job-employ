const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Employ = require('./models/employ.model');
const { validateEmploy } = require('./utils/validation');

const SECRET_KEY = process.env.SECRET_KEY || 'asdfghjkl';


// Login Employ
const loginEmploy = async (req, res) => {
    try {
        const { username, password } = req.body;

        const employ = await Employ.findOne({ username });
        if (!employ) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(password, employ.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate JWT
        const token = jwt.sign({ id: employ.id, username: employ.username }, SECRET_KEY, { expiresIn: '1h' });
        res.status(200).json({ status: "success", message: 'Login successful', token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error logging in', error: err.message });
    }
};
        
    // Middleware to verify token
    const verifyToken = (req, res, next) => {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Access denied. No token provided.' });
        }

        try {
            
            const decoded = jwt.verify(token, SECRET_KEY);
            console.log("Decoded Payload: ", decoded);
            req.userId = decoded;
            //req.user.id = decoded; 
            // console.log(req.user);
            next();
        } catch (err) {
            return res.status(403).json({ message: 'Invalid token' });
        }
    };

  
    

module.exports = {
    loginEmploy,
    verifyToken
};

