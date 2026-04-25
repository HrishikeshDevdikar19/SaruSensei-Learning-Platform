require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');
const promptEngine = require('./promptEngine');

const ai = new GoogleGenAI({});

async function generateOnboardingMessage(topic, reason, confidence) {
  const systemInstruction = promptEngine.getPrompt('systemPrompt');
  const teachingPrompt = promptEngine.getPrompt('teachingPrompt', {
    TOPIC: topic,
    REASON: reason,
    CONFIDENCE: confidence
  });

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: teachingPrompt,
        config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
            responseMimeType: "application/json"
        }
    });
    let rawText = response.text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(rawText);
  } catch (error) {
    console.error("Error calling Gemini API (Onboard):", error);
    throw error;
  }
}

async function generateTutorResponse(chatHistory) {
  const systemInstruction = promptEngine.getPrompt('systemPrompt');
  const teachingPrompt = promptEngine.getPrompt('evaluationPrompt'); // Ensure it uses evaluation logic

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: chatHistory,
        config: {
             systemInstruction: systemInstruction,
             temperature: 0.7,
             responseMimeType: "application/json"
        }
    });
    // Remove potential markdown blocks just in case
    let rawText = response.text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(rawText);
  } catch (error) {
    console.error("Error calling Gemini API (Learn):", error);
    throw error;
  }
}

async function evaluateUnderstanding(chatHistory) {
  const systemInstruction = promptEngine.getPrompt('systemPrompt');
  const evalPrompt = promptEngine.getPrompt('evaluationPrompt');

  const contextContents = [...chatHistory, { role: 'user', parts: [{ text: evalPrompt }] }];

  try {
     const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contextContents,
        config: {
             systemInstruction: systemInstruction,
             temperature: 0.4
        }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API (Evaluate):", error);
    throw error;
  }
}

async function generateQuiz(chatHistory, level) {
  const systemInstruction = promptEngine.getPrompt('systemPrompt');
  // Attempt to extract the topic from the first onboarding message if possible
  let topic = "your current topic";
  if (chatHistory.length > 0 && chatHistory[0].parts[0].text) {
     // rudimentary extraction, but it's okay for now
  }
  
  const quizPrompt = promptEngine.getPrompt('quizPrompt', {
    LEVEL: level,
    TOPIC: topic
  });

  const contextContents = [...chatHistory, { role: 'user', parts: [{ text: quizPrompt }] }];

  try {
     const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contextContents,
        config: {
             systemInstruction: systemInstruction,
             temperature: 0.7
        }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API (Quiz):", error);
    throw error;
  }
}

module.exports = {
  generateOnboardingMessage,
  generateTutorResponse,
  evaluateUnderstanding,
  generateQuiz
};
