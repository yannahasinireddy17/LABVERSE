const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['student', 'faculty', 'admin'],
        required: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    branch: {
        type: String,
        enum: ['CSE', 'ECE', 'AI&DS', null],
        required: function() {
            return this.role === 'student';
        },
        default: null
    },
    year: {
        type: String,
        required: function() {
            return this.role === 'student';
        },
        default: null
    },
    approved: {
        type: Boolean,
        default: false
    }
});

// Middleware to validate student ID format
userSchema.pre('save', function(next) {
    if (this.role === 'student') {
        // Basic format validation
        const studentIdRegex = /^(\d{2})(100)([348])(\d{3,4})$/;
        // Debug log to help diagnose why some IDs are rejected
        // (This will appear in the server console)
        try {
            console.log('User pre-save validation: validating student ID', {
                userId: this.userId,
                regexMatch: studentIdRegex.test(this.userId),
                length: this.userId ? this.userId.length : 0,
                chars: this.userId ? this.userId.split('') : []
            });
        } catch (e) {
            // ignore logging errors
        }

        if (!studentIdRegex.test(this.userId)) {
            throw new Error('Invalid student ID format');
        }
        
        // Year validation
        const yearPrefix = this.userId.substring(0, 2);
        const year = parseInt('20' + yearPrefix);
        const currentYear = new Date().getFullYear();
        
        if (year < 2020 || year > currentYear + 1) {
            throw new Error(`Invalid year in student ID. Year should be between 2020 and ${currentYear + 1}`);
        }

        // Branch code validation and automatic branch setting
        const branchCode = this.userId.charAt(5);  // Changed from 7 to 5 to get the correct position
        switch (branchCode) {
            case '3':
                this.branch = 'CSE';
                break;
            case '4':
                this.branch = 'ECE';
                break;
            case '8':
                this.branch = 'AI&DS';
                break;
            default:
                throw new Error('Invalid branch code. Must be 3 (CSE), 4 (ECE), or 8 (AI&DS)');
        }

        // Set year automatically
        this.year = year.toString();
    }
    next();
});

module.exports = mongoose.model('User', userSchema);