import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import Finance from '../models/Finance.js';
import Academic from '../models/Academic.js';
import Placement from '../models/Placement.js';
import LifeBalance from '../models/LifeBalance.js';
import jwt from 'jsonwebtoken';

// Generate token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        res.status(400);
        throw new Error('Please add all fields');
    }

    // Check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    // Create user
    const user = await User.create({
        name,
        email,
        password, // Handled by mongoose pre save hook
    });

    if (user) {
        // Initialize module tables for the new user
        await Finance.create({ user: user._id });
        await Academic.create({ user: user._id });
        await Placement.create({ user: user._id });
        await LifeBalance.create({ user: user._id });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            profileCompleted: user.profileCompleted,
            token: generateToken(user._id),
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Check for user email
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            profileCompleted: user.profileCompleted,
            age: user.age,
            college: user.college,
            currentYear: user.currentYear,
            passoutYear: user.passoutYear,
            extraDetails: user.extraDetails,
            token: generateToken(user._id),
        });
    } else {
        res.status(401);
        throw new Error('Invalid credentials');
    }
});

// @desc    Get user data
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
    res.status(200).json(req.user);
});

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.age = req.body.age || user.age;
        user.college = req.body.college || user.college;
        user.currentYear = req.body.currentYear || user.currentYear;
        user.passoutYear = req.body.passoutYear || user.passoutYear;
        user.extraDetails = req.body.extraDetails !== undefined ? req.body.extraDetails : user.extraDetails;
        
        // If they provided basic onboarding info, mark profile as completed
        if (req.body.college) {
            user.profileCompleted = true;
        }

        if (req.body.password) {
            user.password = req.body.password;
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            age: updatedUser.age,
            college: updatedUser.college,
            currentYear: updatedUser.currentYear,
            passoutYear: updatedUser.passoutYear,
            extraDetails: updatedUser.extraDetails,
            profileCompleted: updatedUser.profileCompleted,
            token: generateToken(updatedUser._id),
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

export { registerUser, loginUser, getMe, updateProfile };
