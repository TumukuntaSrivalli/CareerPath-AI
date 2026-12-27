import { useState } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { apiClient } from '../api';
import styles from './Chatbot.module.css';

interface Message {
  sender: 'ai' | 'user';
  text: string;
}

const QUICK_PROMPTS = [
  'How do I improve my ATS score?',
  'Suggest stronger bullet points',
  'What skills should I learn first?',
  'Explain the 6-second recruiter view'
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      sender: 'ai', 
      text: 'Hi! I am your AI Career Intelligence Advisor. How can I assist you with your resume, ATS optimization, or interview prep?' 
    }
  ]);
  const [input, setInput] = useState('');

  const sendCustom = async (text: string) => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, { sender: 'user', text }]);
    setInput('');

    try {
      const res = await apiClient.post('/chat', { message: text });
      setMessages(prev => [...prev, { sender: 'ai', text: res.data.reply }]);
    } catch {
      const fallback =
        'Focus on using the Google X-Y-Z formula: Accomplished [X], as measured by [Y], by doing [Z]. Upload your resume on /analyze to inspect your 100-point rubric breakdown.';
      setMessages(prev => [...prev, { sender: 'ai', text: fallback }]);
    }
  };

  const handleSend = () => {
    sendCustom(input);
  };

  return (
    <>
      <button 
        className={styles.fab} 
        onClick={() => setIsOpen(true)}
        aria-label="Open AI Career Assistant"
        title="Chat with AI Career Assistant"
      >
        <MessageSquare size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={styles.chatWindow}
          >
            <div className={styles.header}>
              <div className={styles.headerInfo}>
                <div className={styles.avatar}>
                  <Bot size={18} />
                </div>
                <div>
                  <div className={styles.headerTitle}>AI Career Advisor</div>
                  <div className={styles.statusIndicator}>
                    <span className={styles.statusDot} /> Online • CareerPath Advisor
                  </div>
                </div>
              </div>
              <button 
                className={styles.closeBtn} 
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>
            
            <div className={styles.messages}>
              {messages.map((msg, i) => (
                <div key={i} className={msg.sender === 'ai' ? styles.msgAi : styles.msgUser}>
                  {msg.sender === 'ai' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.72rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '4px' }}>
                      <Sparkles size={11} /> AI Advisor
                    </div>
                  )}
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Quick Prompt Chips */}
            <div className={styles.quickPrompts}>
              {QUICK_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  className={styles.quickChip}
                  onClick={() => sendCustom(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
            
            <div className={styles.inputArea}>
              <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask about resume tips, ATS..." 
                className={styles.input}
              />
              <button className={styles.sendBtn} onClick={handleSend} aria-label="Send message">
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
