const mongoose = require('mongoose');
const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    jobType: {
        type: String,
        enum: ['Full-time', 'Part-time', 'Internship'],
        required: true
    },

    company: {
        type: String,
        required: true
    },
    salary: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    experience: {
        type: Number,
        required: true
    },
    skills: {
        type: String
    },
    applicationDeadline: {
        type: Date
    },
    status: {
        type: String,
        enum: ['Open', 'Closed'],
        default: 'Open'
    },
    createdBy: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);