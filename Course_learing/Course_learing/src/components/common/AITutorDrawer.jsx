import React, { useState, useEffect } from 'react';
import { Bot, Send, Volume2, Sparkles, X, Lightbulb, CheckCircle2, HelpCircle } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const AITutorDrawer = ({ isOpen, onClose, currentContext }) => {
  const [messages, setMessages] = useState([]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Initialize tutor message when context changes
  useEffect(() => {
    if (currentContext) {
      setMessages([
        {
          sender: 'ai',
          text: currentContext.initialHint || `Hi there! I'm EquiBot 🤖. Need help with ${currentContext.topic || 'this concept'}? Try dragging the interactive elements on the screen or ask me any question!`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [currentContext]);

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputQuery;
    if (!text.trim()) return;

    audioSynth.playClick();
    const userMsg = {
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setIsTyping(true);

    // AI Response Simulation based on context
    setTimeout(() => {
      let aiResponseText = `Great question! When working with ${currentContext?.topic || 'math'}, remember that visual intuition comes first. `;
      
      const lower = text.toLowerCase();
      if (lower.includes('hint') || lower.includes('help')) {
        aiResponseText = currentContext?.hint || "Try dragging the blue control points on the graph to see how the numbers change in real-time!";
      } else if (lower.includes('formula') || lower.includes('equation')) {
        aiResponseText = currentContext?.formulaExplanation || "The core formula connects coordinates directly to geometric distance or areas!";
      } else if (lower.includes('why') || lower.includes('how')) {
        aiResponseText = "Mathematics is all about patterns! When you change one variable, the geometric shape adjusts automatically to keep the relationship balanced.";
      } else {
        aiResponseText = `I noticed you asked about "${text}". In ${currentContext?.topic || 'this lesson'}, keep an eye on how the interactive 2D graph and 3D visualization update live! You're doing awesome! 🌟`;
      }

      setMessages(prev => [...prev, {
        sender: 'ai',
        text: aiResponseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
      audioSynth.playSuccess();
    }, 900);
  };

  const handleSpeak = (text) => {
    audioSynth.speakText(text);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-white shadow-2xl border-l border-slate-200 flex flex-col animate-in slide-in-from-right duration-300">
      
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-brand-600 to-indigo-600 text-white flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-inner">
            <Bot className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <h3 className="font-extrabold text-base flex items-center space-x-1.5">
              <span>EquiBot AI Tutor</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </h3>
            <p className="text-xs text-brand-100 font-medium">Instant Visual Math Guidance</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-xl hover:bg-white/20 text-white/80 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
        
        {/* Quick Helper Chips */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          <button
            onClick={() => handleSendMessage("Give me a hint!")}
            className="text-xs bg-white text-brand-700 px-3 py-1.5 rounded-xl border border-brand-200 font-bold hover:bg-brand-50 shadow-xs flex items-center space-x-1"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span>Give me a hint</span>
          </button>

          <button
            onClick={() => handleSendMessage("Explain formula")}
            className="text-xs bg-white text-indigo-700 px-3 py-1.5 rounded-xl border border-indigo-200 font-bold hover:bg-indigo-50 shadow-xs flex items-center space-x-1"
          >
            <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
            <span>Explain formula</span>
          </button>
        </div>

        {messages.map((msg, idx) => {
          const isAI = msg.sender === 'ai';
          return (
            <div
              key={idx}
              className={`flex items-start space-x-2.5 ${isAI ? 'justify-start' : 'justify-end'}`}
            >
              {isAI && (
                <div className="w-8 h-8 rounded-xl bg-brand-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                  🤖
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl p-3.5 text-sm shadow-xs ${
                  isAI
                    ? 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-none'
                    : 'bg-brand-600 text-white font-medium rounded-tr-none'
                }`}
              >
                <p className="leading-relaxed">{msg.text}</p>
                <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-100 text-[10px] text-slate-400">
                  <span>{msg.time}</span>
                  {isAI && (
                    <button
                      onClick={() => handleSpeak(msg.text)}
                      className="hover:text-brand-600 flex items-center space-x-1"
                      title="Read aloud"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Listen</span>
                    </button>
                  )}
                </div>
              </div>

              {!isAI && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center font-bold text-xs shrink-0">
                  👤
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-center space-x-2 text-slate-400 text-xs italic pl-2">
            <Bot className="w-4 h-4 animate-spin text-brand-500" />
            <span>EquiBot is thinking...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <div className="p-3.5 bg-white border-t border-slate-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask EquiBot anything about this lesson..."
            className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <button
            type="submit"
            className="p-2.5 bg-brand-600 text-white rounded-xl hover:bg-brand-700 transition shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
};

export default AITutorDrawer;
