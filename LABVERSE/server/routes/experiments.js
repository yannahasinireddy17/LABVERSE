const router = require('express').Router();
const { auth, isFaculty } = require('../middleware/auth');
const Experiment = require('../models/Experiment');

// Create experiment (faculty only)
router.post('/', auth, isFaculty, async (req, res) => {
    try {
        const experiment = new Experiment({
            ...req.body,
            createdBy: req.user._id
        });
        await experiment.save();
        res.status(201).json(experiment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all experiments
router.get('/', auth, async (req, res) => {
    try {
        const experiments = await Experiment.find()
            .populate('createdBy', 'name');
        res.json(experiments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get experiments by branch
router.get('/branch/:branch', auth, async (req, res) => {
    try {
        const experiments = await Experiment.find({ branch: req.params.branch })
            .populate('createdBy', 'name');
        res.json(experiments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single experiment
router.get('/:id', auth, async (req, res) => {
    try {
        const experiment = await Experiment.findById(req.params.id)
            .populate('createdBy', 'name');
        if (!experiment) {
            return res.status(404).json({ message: 'Experiment not found' });
        }
        res.json(experiment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update experiment (faculty only)
router.put('/:id', auth, isFaculty, async (req, res) => {
    try {
        const experiment = await Experiment.findOneAndUpdate(
            { _id: req.params.id, createdBy: req.user._id },
            req.body,
            { new: true }
        );
        if (!experiment) {
            return res.status(404).json({ message: 'Experiment not found' });
        }
        res.json(experiment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete experiment (faculty only)
router.delete('/:id', auth, isFaculty, async (req, res) => {
    try {
        const experiment = await Experiment.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user._id
        });
        if (!experiment) {
            return res.status(404).json({ message: 'Experiment not found' });
        }
        res.json({ message: 'Experiment deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;