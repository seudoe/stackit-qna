const express = require('express');
const Answer = require('../models/Answer');
const Question = require('../models/Question');
const Notification = require('../models/Notification');
const auth = require('../middleware/auth');

const router = express.Router();

// Create answer
router.post('/', auth, async (req, res) => {
  try {
    const { content, questionId } = req.body;

    const question = await Question.findById(questionId).populate('author');
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const answer = new Answer({
      content,
      author: req.user._id,
      question: questionId
    });

    await answer.save();
    await answer.populate('author', 'username');

    // Create notification for question author
    if (!question.author._id.equals(req.user._id)) {
      const notification = new Notification({
        recipient: question.author._id,
        sender: req.user._id,
        type: 'answer',
        message: `${req.user.username} answered your question: ${question.title}`,
        questionId: questionId,
        answerId: answer._id
      });
      await notification.save();
    }

    res.status(201).json(answer);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/:id/vote', auth, async (req, res) => { // Vote on answer
  try {
    const { type } = req.body;
    const answer = await Answer.findById(req.params.id);
    
    if (!answer) {
      return res.status(404).json({ message: 'Answer not found' });
    }

    const userId = req.user._id;
    
    answer.votes.upvotes = answer.votes.upvotes.filter(id => !id.equals(userId)); // Remove existing votes
    answer.votes.downvotes = answer.votes.downvotes.filter(id => !id.equals(userId));
    
    if (type === 'up') { // Add new vote
      answer.votes.upvotes.push(userId);
    } else if (type === 'down') {
      answer.votes.downvotes.push(userId);
    }

    await answer.save();
    res.json(answer);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/:id/accept', auth, async (req, res) => {  // Accept answer 
  try {
    const answer = await Answer.findById(req.params.id);
    if (!answer) {
      return res.status(404).json({ message: 'Answer not found' });
    }

    const question = await Question.findById(answer.question);
    if (!question.author.equals(req.user._id)) {
      return res.status(403).json({ message: 'Only question author can accept answers' });
    }

    await Answer.updateMany({ question: answer.question }, { isAccepted: false }); // Unaccept previous answer
    
    answer.isAccepted = true; // Accept this answer
    await answer.save();

    question.acceptedAnswer = answer._id; // Update question
    await question.save();

    res.json(answer);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;