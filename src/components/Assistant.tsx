import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Mic, MicOff, Send, X, Bot, Sparkles, TrendingUp, AlertCircle } from 'lucide-react';
import { Vendor, Purchase } from '../types';

interface Message {
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface AssistantProps {
    vendors: Vendor[];
    purchases: Purchase[];
    onNavigate: (tab: string) => void;
}

export function Assistant({ vendors, purchases, onNavigate }: AssistantProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content: "Hello! I'm your AI Procurement Assistant. How can I help you manage your shop today? You can ask me things like 'Who is my top vendor?' or 'How much did I spend this month?'",
            timestamp: new Date(),
        }
    ]);
    const [isListening, setIsListening] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const processQuery = (query: string) => {
        const q = query.toLowerCase();
        let response = "I'm not sure I understand that. Try asking about your spending, vendors, or products.";

        if (q.includes('spending') || q.includes('spent') || q.includes('how much')) {
            const total = purchases.reduce((sum, p) => sum + (p.quantity * p.price), 0);
            response = `Your total outflow across all recorded transactions is ₹${total.toLocaleString()}. Would you like a breakdown by month?`;
        } else if (q.includes('vendor') || q.includes('supplier')) {
            if (vendors.length === 0) {
                response = "You haven't added any vendors yet. Would you like to go to the Vendors tab to add one?";
            } else {
                const topVendor = vendors[0].name; // Simplified logic for demo
                response = `You have ${vendors.length} vendors registered. Your primary supplier seems to be ${topVendor}.`;
            }
        } else if (q.includes('go to') || q.includes('show') || q.includes('open')) {
            if (q.includes('vendor')) {
                onNavigate('vendors');
                response = "Navigating to your Vendor Directory...";
            } else if (q.includes('purchase')) {
                onNavigate('purchases');
                response = "Opening your Purchase Ledger...";
            } else if (q.includes('report')) {
                onNavigate('reports');
                response = "Generating your business reports...";
            } else if (q.includes('insight')) {
                onNavigate('insights');
                response = "Switching to AI Analytics view...";
            }
        } else if (q.includes('help') || q.includes('what can you do')) {
            response = "I can help you navigate the app, analyze your spending, identify top suppliers, and provide procurement insights. Try saying 'Show me reports' or 'How much have I spent?'";
        }

        setMessages(prev => [...prev, { role: 'assistant', content: response, timestamp: new Date() }]);
    };

    const handleSend = () => {
        if (!input.trim()) return;
        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', content: userMsg, timestamp: new Date() }]);
        setInput('');
        setTimeout(() => processQuery(userMsg), 500);
    };

    const toggleListening = () => {
        if (!('webkitSpeechRecognition' in window)) {
            alert("Speech recognition is not supported in this browser.");
            return;
        }

        const recognition = new (window as any).webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-IN';

        if (isListening) {
            recognition.stop();
            setIsListening(false);
        } else {
            setIsListening(true);
            recognition.start();
            recognition.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                setInput(transcript);
                setIsListening(false);
            };
            recognition.onerror = () => setIsListening(false);
        }
    };

    return (
        <>
            {/* FAB */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-8 right-8 p-4 rounded-3xl shadow-2xl transition-all duration-500 z-50 group ${isOpen ? 'scale-0' : 'scale-100 hover:scale-110'
                    } bg-gradient-to-br from-emerald-500 to-blue-600 text-white ring-4 ring-emerald-500/20`}
            >
                <div className="relative">
                    <MessageSquare className="w-8 h-8" />
                    <div className="absolute top-[-4px] right-[-4px] w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
                </div>
            </button>

            {/* Assistant Modal */}
            <div
                className={`fixed inset-0 z-50 flex items-end justify-end p-4 sm:p-8 pointer-events-none transition-all duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'
                    }`}
            >
                <div className={`w-full max-w-[440px] h-[600px] glass-card flex flex-col pointer-events-auto shadow-2xl transition-transform duration-500 ${isOpen ? 'translate-y-0' : 'translate-y-20'
                    }`}>
                    {/* Header */}
                    <div className="p-6 border-b border-[var(--glass-border)] flex items-center justify-between bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-t-2xl">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-500 rounded-xl">
                                <Bot className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-black text-slate-900 dark:text-white">Procurement AI</h3>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                    <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Active Insight Mode</span>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-2 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-xl transition-colors"
                        >
                            <X className="w-5 h-5 text-slate-500" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm border ${msg.role === 'user'
                                        ? 'bg-emerald-500 text-white border-emerald-400'
                                        : 'bg-white/50 dark:bg-slate-800/50 text-slate-800 dark:text-slate-100 border-[var(--glass-border)]'
                                    }`}>
                                    <p className="text-sm font-medium leading-relaxed">{msg.content}</p>
                                    <p className={`text-[10px] mt-2 font-bold opacity-60 uppercase tracking-tighter ${msg.role === 'user' ? 'text-emerald-100' : 'text-slate-500'
                                        }`}>
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Controls Hook */}
                    <div className="p-6 bg-slate-50/50 dark:bg-slate-900/50 border-t border-[var(--glass-border)] rounded-b-2xl">
                        {/* Quick Actions Bar */}
                        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
                            {['Spending Sum', 'Top Vendors', 'Insights'].map(item => (
                                <button
                                    key={item}
                                    onClick={() => setInput(item)}
                                    className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-[var(--glass-border)] rounded-xl text-[10px] font-black uppercase text-slate-500 hover:text-emerald-500 hover:border-emerald-500 transition-all whitespace-nowrap"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={toggleListening}
                                className={`p-3 rounded-2xl transition-all ${isListening
                                        ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/25'
                                        : 'bg-white/50 dark:bg-slate-800/50 text-slate-500 border border-[var(--glass-border)] hover:text-emerald-500'
                                    }`}
                            >
                                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                            </button>
                            <div className="flex-1 relative">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Ask your assistant..."
                                    className="w-full bg-white/50 dark:bg-slate-800/50 border border-[var(--glass-border)] rounded-2xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none transition-all dark:text-white"
                                />
                            </div>
                            <button
                                onClick={handleSend}
                                disabled={!input.trim()}
                                className="p-3 bg-emerald-500 text-white rounded-2xl shadow-lg shadow-emerald-500/25 disabled:opacity-50 hover:scale-105 active:scale-95 transition-all"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
