const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Register
router.post('/register', async (req, res) => {
    try {
        console.log('Registration request:', req.body); // Debug log
        const { userId, password, role, name, branch, year } = req.body;

        if (!userId || !password || !role || !name) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ userId });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User already exists'
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // For student role, validate and set branch based on ID
        let userBranch = branch;
        let userYear = year;
        
        if (role === 'student') {
            const branchCode = userId.charAt(5);
            switch (branchCode) {
                case '3':
                    userBranch = 'CSE';
                    break;
                case '4':
                    userBranch = 'ECE';
                    break;
                case '8':
                    userBranch = 'AI&DS';
                    break;
                default:
                    return res.status(400).json({ message: 'Invalid branch code in student ID' });
            }
            userYear = '20' + userId.substring(0, 2);
        }

        // Create new user
        const user = new User({
            userId,
            password: hashedPassword,
            role,
            name,
            branch: userBranch,
            year: userYear,
            approved: role === 'admin' // Admin is auto-approved
        });

        await user.save();
        res.status(201).json({ 
            success: true,
            message: 'User registered successfully' 
        });
    } catch (error) {
        // Log the error server-side for debugging
        console.error('Register error:', error);
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { userId, password } = req.body;

        // Find user
        const user = await User.findOne({ userId });
        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }

        // Check if user is approved
        if (!user.approved) {
            return res.status(403).json({ message: 'Account pending approval' });
        }

        // Validate password
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(400).json({ message: 'Invalid password' });
        }

        // Create token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '1d' }
        );

        res.json({
            token,
            user: {
                id: user._id,
                userId: user.userId,
                name: user.name,
                role: user.role,
                branch: user.branch,
                year: user.year
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Admin - Get pending approvals
router.get('/pending-approvals', async (req, res) => {
    try {
        const pendingUsers = await User.find({ approved: false });
        res.json(pendingUsers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Admin - Approve user
router.put('/approve/:userId', async (req, res) => {
    try {
        const user = await User.findOneAndUpdate(
            { userId: req.params.userId },
            { approved: true },
            { new: true }
        );
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: 'User approved successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;