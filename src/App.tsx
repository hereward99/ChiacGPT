/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Send, User, Bot, Menu, X, Trash2, Github } from 'lucide-react';
import { sendMessage, Message } from './services/geminiService';

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Well hello chummy! Comment ça swing aujourd'hui? Welcome à ChiacGPT. J'suis right content de te voir ici. Tu veux jaser de quoi, man?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const response = await sendMessage(newMessages);
    
    setMessages([...newMessages, { role: 'model', text: response || "Oups, j'ai eu un brain-fart. Re-try-er ça, chummy." }]);
    setIsLoading(false);
  };

  const clearChat = () => {
    setMessages([{
      role: 'model',
      text: "Kitchen party reset! On recommence à zéro, chummy. De quoi tu veux talk-er astheure?"
    }]);
  };

  return (
    <div className="flex h-screen bg-natural-bg text-natural-text overflow-hidden font-sans">
      {/* Sidebar - Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-natural-sidebar/30 border-r border-natural-border p-6 flex flex-col gap-4 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 bg-natural-accent rounded-full flex items-center justify-center shrink-0">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-serif italic font-bold text-natural-heading">ChiacGPT</h1>
            <p className="text-[10px] uppercase tracking-widest opacity-70">L'IA de Moncton, NB</p>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden ml-auto p-1 hover:bg-natural-border/50 rounded-md"
          >
            <X className="w-5 h-5 text-natural-text" />
          </button>
        </div>

        <div className="text-[10px] font-bold text-[#8A8A7A] uppercase tracking-tighter mt-4">Tes Conversations</div>
        <div className="flex-1 space-y-2 overflow-y-auto">
          <div className="bg-white p-3 rounded-xl border border-natural-border text-sm shadow-sm">
            <p className="font-semibold truncate">Kitchen Party Talk</p>
            <p className="text-xs opacity-60 italic">Right now • Active</p>
          </div>
        </div>

        <div className="mt-auto space-y-3">
          <div className="p-4 bg-natural-accent/10 rounded-2xl border border-natural-accent/20">
            <p className="text-xs italic leading-relaxed text-natural-accent">"On va avoir une right de bonne time aujourd'hui, man!"</p>
          </div>
          <button 
            onClick={clearChat}
            className="flex items-center gap-3 w-full p-3 text-natural-text/70 hover:text-natural-accent hover:bg-white/50 rounded-xl transition-colors text-sm font-medium"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clearer le chat</span>
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0 relative h-full">
        {/* Header */}
        <header className="h-20 shrink-0 border-b border-natural-border bg-white/50 flex items-center justify-between px-8 sticky top-0 z-30 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-natural-border/30 rounded-md"
            >
              <Menu className="w-6 h-6 text-natural-text" />
            </button>
            <div className="hidden lg:flex gap-6 items-center text-xs font-semibold uppercase tracking-wider text-natural-text/60">
              <span className="hover:text-natural-accent cursor-pointer transition-colors">Le Wharf</span>
              <span className="hover:text-natural-accent cursor-pointer transition-colors">Kitchen Party</span>
            </div>
          </div>
          
          <div className="bg-natural-accent text-white px-5 py-2 rounded-full text-sm font-bold uppercase tracking-widest cursor-pointer hover:bg-[#4A4A30] transition-colors shadow-sm">
            Signer In
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-8 lg:px-12">
          <div className="max-w-3xl mx-auto space-y-8">
            <AnimatePresence mode="popLayout">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start items-start'}`}
                >
                  {msg.role === 'model' && (
                    <div className="w-8 h-8 bg-natural-accent rounded-full shrink-0 mt-2 flex items-center justify-center text-[10px] text-white font-bold">
                      CG
                    </div>
                  )}
                  
                  <div className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`px-6 py-4 shadow-sm border border-natural-border ${
                      msg.role === 'user' 
                        ? 'bg-white rounded-t-3xl rounded-bl-3xl text-natural-text' 
                        : 'bg-[#FDFDFB] rounded-t-3xl rounded-br-3xl text-natural-text leading-relaxed'
                    }`}>
                      <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                      
                      {msg.role === 'model' && msg.text.includes("?") && (
                         <div className="mt-4 pt-4 border-t border-natural-sidebar flex flex-wrap gap-2">
                           <button className="text-[10px] font-bold uppercase tracking-widest bg-natural-sidebar px-4 py-2 rounded-full hover:bg-natural-border transition-colors">Checker ça</button>
                           <button className="text-[10px] font-bold uppercase tracking-widest bg-natural-sidebar px-4 py-2 rounded-full hover:bg-natural-border transition-colors">Talker avec chummy</button>
                         </div>
                      )}
                    </div>
                    <span className="mt-2 text-[9px] text-[#A1A191] uppercase tracking-[0.2em] font-bold px-2">
                      {msg.role === 'user' ? 'You' : 'ChiacGPT'}
                    </span>
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <div className="flex justify-center py-4">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-natural-accent/5 border border-dashed border-natural-accent/30 rounded-full px-8 py-2"
                  >
                    <p className="text-xs italic text-natural-accent">ChiacGPT est après searcher pour de quoi de right cool...</p>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <section className="px-8 pb-8 pt-4">
          <div className="max-w-3xl mx-auto">
            <div className="h-20 bg-white rounded-[32px] border border-natural-border shadow-2xl p-2 flex items-center">
              <div className="w-12 h-12 flex items-center justify-center text-[#A1A191]">
                <Github className="w-6 h-6" />
              </div>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Writer ton message ici, tsé..."
                className="flex-1 px-4 text-md focus:outline-none placeholder:italic placeholder:text-[#B1B1A1] bg-transparent text-natural-text"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className={`h-16 px-8 rounded-[28px] font-bold text-sm uppercase tracking-widest shadow-lg transition-all active:scale-95 ${
                  isLoading || !input.trim() 
                    ? 'bg-natural-border text-white cursor-not-allowed shadow-none' 
                    : 'bg-natural-accent text-white hover:bg-[#4A4A30]'
                }`}
              >
                Sender
              </button>
            </div>
            <p className="text-[10px] text-center mt-4 opacity-40 font-medium uppercase tracking-[0.2em]">
              Built right here in Acadie • 2026
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
