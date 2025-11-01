const express = require('express');
const Question = require('../models/Question');
const Answer = require('../models/Answer');
const auth = require('../middleware/auth');

const router = express.Router();


router.get('/', async (req, res) => {   // Get all questions
  try {
    const questions = await Question.find()
      .populate('author', 'username')
      .sort({ createdAt: -1 });
    
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});


router.get('/:id', async (req, res) => {  // Get single question with answers
  try {
    const question = await Question.findById(req.params.id)
      .populate('author', 'username');
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const answers = await Answer.find({ question: req.params.id })
      .populate('author', 'username')
      .sort({ createdAt: -1 });

    res.json({ question, answers });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});


router.post('/', auth, async (req, res) => {    // Create question
  try {
    const { title, description, tags } = req.body;

    const question = new Question({
      title,
      description,
      tags,
      author: req.user._id
    });

    await question.save();
    await question.populate('author', 'username');

    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/:id/vote', auth, async (req, res) => {  // Vote on question
  try {
    const { type } = req.body; // 'up' or 'down'
    const question = await Question.findById(req.params.id);
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const userId = req.user._id;
    
    // Remove existing votes
    question.votes.upvotes = question.votes.upvotes.filter(id => !id.equals(userId));
    question.votes.downvotes = question.votes.downvotes.filter(id => !id.equals(userId));
    
    // Add new vote
    if (type === 'up') {
      question.votes.upvotes.push(userId);
    } else if (type === 'down') {
      question.votes.downvotes.push(userId);
    }

    await question.save();
    res.json(question);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;