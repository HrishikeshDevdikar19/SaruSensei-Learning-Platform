import { useState } from 'react';
import { api } from '../services/api';

export function useTutor() {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);

  const gainXp = (amount) => {
    let leveledUp = false;
    let newLevel = level;
    setXp(prev => {
      const newXp = prev + amount;
      if (newXp >= 100) {
        newLevel = level + 1;
        setLevel(newLevel);
        leveledUp = true;
        return newXp - 100;
      }
      return newXp;
    });
    return { leveledUp, newLevel };
  };

  const startSession = async ({ topic, reason, confidence }) => {
    setIsTyping(true);
    try {
      const data = await api.onboard(topic, reason, confidence);
      setMessages([{ role: 'model', parts: [{ text: data.message }] }]);
      setIsOnboarded(true);
    } catch (error) {
      console.error("Error onboarding:", error);
      alert("Failed to start session. Ensure backend is running.");
    } finally {
      setIsTyping(false);
    }
  };

  const sendMessage = async (text) => {
    const newUserMsg = { role: 'user', parts: [{ text }] };
    const updatedHistory = [...messages, newUserMsg];
    
    setMessages(updatedHistory);
    setIsTyping(true);

    try {
      // Logic for Level 10 Quiz
      let data;
      if (level > 0 && level % 10 === 0) {
         data = await api.quiz(updatedHistory, level);
         // Reset to avoid infinite quizzes
         setLevel(l => l + 1); 
      } else {
         data = await api.learn(updatedHistory);
      }

      setMessages([...updatedHistory, { role: 'model', parts: [{ text: data.message }] }]);
      
      // Determine XP gained
      if (data.message.toLowerCase().includes("✅ evaluation: correct") || data.message.toLowerCase().includes("✅ evaluation: partially correct")) {
        gainXp(40);
      } else {
        gainXp(15); // Still gain XP for trying
      }

    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(messages); // rollback
      alert("Failed to send message.");
    } finally {
      setIsTyping(false);
    }
  };

  const evaluate = async () => {
    setIsTyping(true);
    try {
      const data = await api.evaluate(messages);
      const evalMessage = { 
        role: 'model', 
        parts: [{ text: `### 📊 Evaluation Report\n\n${data.evaluation}` }] 
      };
      setMessages(prev => [...prev, evalMessage]);
    } catch (error) {
       console.error("Error evaluating:", error);
       alert("Failed to evaluate.");
    } finally {
      setIsTyping(false);
    }
  };

  return {
    isOnboarded,
    messages,
    isTyping,
    level,
    xp,
    startSession,
    sendMessage,
    evaluate
  };
}
