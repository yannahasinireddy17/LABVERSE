const mongoose = require('mongoose');

const experimentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    department: {
        type: String,
        enum: ['CSE', 'ECE', 'AI&DS', 'Physics', 'Chemistry'],
        required: true
    },
    type: {
        type: String,
        enum: ['simulation', 'virtual-lab', 'interactive'],
        required: true
    },
    difficulty: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
        default: 'beginner'
    },
    content: {
        theory: {
            type: String,
            required: true
        },
        procedure: {
            type: String,
            required: true
        },
        instructions: String,
        simulationUrl: String,
        codeTemplate: String,
        expectedOutput: String,
        resources: [String]
    },
    duration: {
        type: Number, // in minutes
        default: 60
    },
    isLive: {
        type: Boolean,
        default: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    created: {
        type: Date,
        default: Date.now
    },
    // Track student progress
    studentProgress: [{
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        status: {
            type: String,
            enum: ['not-started', 'in-progress', 'completed'],
            default: 'not-started'
        },
        startedAt: Date,
        completedAt: Date,
        score: Number,
        feedback: String
    }]
});

module.exports = mongoose.model('Experiment', experimentSchema);