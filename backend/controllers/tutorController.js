const aiService = require('../services/aiService');
const { onboardSchema, learnSchema } = require('../utils/validator');
const { z } = require('zod');

exports.onboard = async (req, res, next) => {
  try {
    const { topic, reason, confidence } = onboardSchema.parse(req.body);
    const message = await aiService.generateOnboardingMessage(topic, reason, confidence);
    res.json({ message });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid input", details: error.errors });
    }
    next(error);
  }
};

exports.learn = async (req, res, next) => {
  try {
    const { chatHistory } = learnSchema.parse(req.body);
    const message = await aiService.generateTutorResponse(chatHistory);
    res.json({ message });
  } catch (error) {
     if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid input", details: error.errors });
    }
    next(error);
  }
};

exports.evaluate = async (req, res, next) => {
  try {
    const { chatHistory } = learnSchema.parse(req.body);
    const evaluation = await aiService.evaluateUnderstanding(chatHistory);
    res.json({ evaluation });
  } catch (error) {
     if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid input", details: error.errors });
    }
    next(error);
  }
};

exports.quiz = async (req, res, next) => {
  try {
    const { chatHistory } = learnSchema.parse(req.body);
    const level = req.body.level || 10;
    const quizMessage = await aiService.generateQuiz(chatHistory, level);
    res.json({ message: quizMessage });
  } catch (error) {
     if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid input", details: error.errors });
    }
    next(error);
  }
};
