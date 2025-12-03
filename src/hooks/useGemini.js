import { useState, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const useGemini = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chatSession, setChatSession] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!API_KEY) {
      setError('API Key bulunamadı!');
      return;
    }

    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const session = model.startChat({
      history: [],
      generationConfig: {
        maxOutputTokens: 1000,
      },
    });

    setChatSession(session);
  }, []);

  const sendMessage = async (userMessage) => {
    if (!chatSession) return;

    setLoading(true);
    setError(null);

    try {
      const userMsgObj = { role: 'user', text: userMessage };
      setMessages((prev) => [...prev, userMsgObj]);

      const result = await chatSession.sendMessage(userMessage);
      const responseText = result.response.text();

      const botMsgObj = { role: 'model', text: responseText };
      setMessages((prev) => [...prev, botMsgObj]);
    } catch (err) {
      console.error(err);
      setError('Mesaj gönderilirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return { messages, loading, error, sendMessage };
};
