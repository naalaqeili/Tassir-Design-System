import { useState, useEffect, useRef } from 'react';
import { X, Send, Sparkles, Minimize2, Maximize2, Bot, MessageCircle } from 'lucide-react';
import { TassirButton } from './TassirButton';
import { GlassInput } from './GlassInput';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'agent';
  timestamp: Date;
}

const initialMessages: Message[] = [
  {
    id: 1,
    text: "Hello! I'm your Tassir AI assistant. I can help you with analytics insights, workflow optimization, and system navigation. How can I assist you today?",
    sender: 'agent',
    timestamp: new Date(),
  }
];

const quickPrompts = [
  "Show me today's analytics",
  "What workflows need attention?",
  "Generate executive report",
  "Optimize resource allocation"
];

export function ChatAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text?: string) => {
    const messageText = text || inputValue;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const agentMessage: Message = {
        id: messages.length + 2,
        text: getAgentResponse(messageText),
        sender: 'agent',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, agentMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const getAgentResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('analytics')) {
      return "Based on your recent analytics, I've identified a 12% increase in operational efficiency. System utilization is at 87%, and we have 3 anomalies detected that require attention. Would you like me to generate a detailed report?";
    } else if (lowerMessage.includes('workflow')) {
      return "Currently, you have 23 active workflows with 5 requiring immediate attention. The Priority-A workflow has been pending for 48 hours and needs approval. Shall I bring up the workflow dashboard?";
    } else if (lowerMessage.includes('report')) {
      return "I can generate an executive report including KPIs, operational metrics, and strategic insights. This will include data from the last 30 days. Would you like me to proceed with the report generation?";
    } else if (lowerMessage.includes('optimize')) {
      return "AI analysis suggests redistributing server load across clusters B and C for 15% efficiency improvement. I've also identified 3 underutilized resources. Would you like to see the optimization recommendations?";
    } else {
      return "I understand. I can help you with system navigation, data analysis, workflow management, and generating insights. What specific area would you like assistance with?";
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 rounded-full shadow-tassir-lg transition-all hover:scale-110 hover:shadow-tassir-xl"
        style={{
          background: 'linear-gradient(135deg, var(--tassir-purple), var(--tassir-navy))',
          zIndex: 1000,
        }}
      >
        <MessageCircle className="w-6 h-6 text-white" />
        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold bg-[var(--tassir-orange)] text-white">
          1
        </div>
      </button>
    );
  }

  return (
    <div 
      className="glass-panel-lg fixed bottom-6 right-6 shadow-tassir-xl transition-all"
      style={{
        width: isMinimized ? '320px' : '400px',
        height: isMinimized ? '60px' : '600px',
        zIndex: 1000,
      }}
    >
      {/* Header */}
      <div className="ai-feature flex items-center justify-between p-4 border-b divider-tassir rounded-t-lg">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[rgba(66,0,166,0.1)]">
            <Bot className="w-5 h-5 text-[var(--tassir-purple)]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-[var(--tassir-navy)]">
                Tassir AI Assistant
              </span>
              <div className="ai-badge flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                AI
              </div>
            </div>
            <div className="text-xs text-[var(--tassir-text-muted)]">
              Online • Ready to assist
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1.5 rounded-lg hover:bg-[var(--tassir-section)] transition-colors"
          >
            {isMinimized ? (
              <Maximize2 className="w-4 h-4 text-[var(--tassir-text-muted)]" />
            ) : (
              <Minimize2 className="w-4 h-4 text-[var(--tassir-text-muted)]" />
            )}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg hover:bg-[var(--tassir-section)] transition-colors"
          >
            <X className="w-4 h-4 text-[var(--tassir-text-muted)]" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="p-4 space-y-4 overflow-y-auto" style={{ height: 'calc(100% - 200px)' }}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.sender === 'user' 
                      ? 'bg-[var(--tassir-navy)] text-white' 
                      : 'bg-[rgba(66,0,166,0.08)] text-[var(--tassir-navy)]'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <div className="text-xs mt-1 opacity-70">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="p-3 rounded-lg bg-[rgba(66,0,166,0.08)]">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-[var(--tassir-purple)] animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-[var(--tassir-purple)] animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-[var(--tassir-purple)] animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {quickPrompts.slice(0, 2).map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => handleSend(prompt)}
                  className="text-xs px-3 py-1.5 rounded-lg border divider-tassir transition-all hover:border-[var(--tassir-purple)] bg-white text-[var(--tassir-text-secondary)]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t divider-tassir">
            <div className="flex gap-2">
              <GlassInput
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1"
              />
              <button
                onClick={() => handleSend()}
                className="p-2 rounded-lg transition-all disabled:opacity-50"
                style={{
                  background: inputValue.trim() ? 'var(--tassir-purple)' : 'var(--tassir-section)',
                  color: inputValue.trim() ? 'white' : 'var(--tassir-text-muted)',
                }}
                disabled={!inputValue.trim()}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}