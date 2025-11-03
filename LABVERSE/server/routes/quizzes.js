const router = require('express').Router();
const { auth, isFaculty } = require('../middleware/auth');
const Quiz = require('../models/Quiz');

// Create quiz (faculty only)
router.post('/', auth, isFaculty, async (req, res) => {
    try {
        const quiz = new Quiz({
            ...req.body,
            createdBy: req.user._id
        });
        await quiz.save();
        res.status(201).json(quiz);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get quizzes by experiment
router.get('/experiment/:experimentId', auth, async (req, res) => {
    try {
        const quizzes = await Quiz.find({ experiment: req.params.experimentId })
            .populate('createdBy', 'name')
            .populate('experiment', 'title');
        res.json(quizzes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single quiz
router.get('/:id', auth, async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id)
            .populate('createdBy', 'name')
            .populate('experiment', 'title');
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }
        
        // If user is a student, don't send correct answers
        if (req.user.role === 'student') {
            quiz.questions = quiz.questions.map(q => ({
                ...q.toObject(),
                correctAnswer: undefined
            }));
        }
        
        res.json(quiz);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Submit quiz answers (students only)
router.post('/:id/submit', auth, async (req, res) => {
    try {
        if (req.user.role !== 'student') {
            return res.status(403).json({ message: 'Only students can submit quizzes' });
        }

        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }

        const { answers } = req.body;
        let score = 0;
        
        // Calculate score
        quiz.questions.forEach((question, index) => {
            if (answers[index] === question.correctAnswer) {
                score++;
            }
        });

        res.json({
            score,
            total: quiz.questions.length,
            percentage: (score / quiz.questions.length) * 100
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update quiz (faculty only)
router.put('/:id', auth, isFaculty, async (req, res) => {
    try {
        const quiz = await Quiz.findOneAndUpdate(
            { _id: req.params.id, createdBy: req.user._id },
            req.body,
            { new: true }
        );
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }
        res.json(quiz);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete quiz (faculty only)
router.delete('/:id', auth, isFaculty, async (req, res) => {
    try {
        const quiz = await Quiz.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user._id
        });
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }
        res.json({ message: 'Quiz deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;