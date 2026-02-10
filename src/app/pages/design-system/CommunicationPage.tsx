import { MessageSquare, User, Send } from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";
import { useState } from "react";

export default function CommunicationPage() {
  const [message, setMessage] = useState("");

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Communication</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          Chat interfaces, comments, mentions, and messaging components.
        </p>
      </div>

      <ComponentShowcase title="Chat Interface" description="Real-time messaging components" icon={MessageSquare}>
        <div className="tassir-card p-6 h-96 flex flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto mb-4">
            {[
              { user: 'System', message: 'Welcome to the team chat', time: '9:00 AM', isSystem: true },
              { user: 'John Doe', message: 'Good morning team! Ready for the meeting?', time: '9:15 AM', isMe: false },
              { user: 'You', message: 'Yes, joining now', time: '9:16 AM', isMe: true },
            ].map((msg, idx) => (
              <div key={idx} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs space-y-1 ${msg.isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                  {!msg.isSystem && (
                    <span className="text-xs font-medium" style={{ color: 'var(--tassir-text-secondary)' }}>
                      {msg.user}
                    </span>
                  )}
                  <div 
                    className="px-4 py-2 rounded-lg"
                    style={{
                      background: msg.isSystem ? 'var(--tassir-section)' :
                                msg.isMe ? 'var(--tassir-navy)' : 'var(--tassir-glass-bg)',
                      color: msg.isMe ? 'white' : 'var(--tassir-text-primary)'
                    }}
                  >
                    <p className="text-sm">{msg.message}</p>
                  </div>
                  <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg tassir-glass"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
            <button 
              className="px-6 py-3 rounded-lg font-medium flex items-center gap-2"
              style={{ background: 'var(--tassir-navy)', color: 'white' }}
            >
              <Send size={18} />
              Send
            </button>
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Comments" description="Threaded discussion components" icon={MessageSquare}>
        <div className="space-y-4">
          {[
            { user: 'Alice Johnson', role: 'Executive', comment: 'This proposal looks promising. Can we review the budget breakdown?', time: '2 hours ago', replies: 2 },
            { user: 'Bob Smith', role: 'Manager', comment: 'I\'ve attached the revised timeline document.', time: '4 hours ago', replies: 0 },
          ].map((comment, idx) => (
            <div key={idx} className="tassir-card p-6 space-y-3">
              <div className="flex items-start gap-4">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--tassir-navy)', color: 'white' }}
                >
                  {comment.user.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium" style={{ color: 'var(--tassir-navy)' }}>
                      {comment.user}
                    </span>
                    <span className="px-2 py-0.5 rounded text-xs" style={{ background: 'var(--tassir-section)', color: 'var(--tassir-text-secondary)' }}>
                      {comment.role}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
                      {comment.time}
                    </span>
                  </div>
                  <p style={{ color: 'var(--tassir-text-secondary)' }}>{comment.comment}</p>
                  <div className="flex gap-4 mt-3">
                    <button className="text-sm hover:underline" style={{ color: 'var(--tassir-navy)' }}>
                      Reply
                    </button>
                    {comment.replies > 0 && (
                      <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>
                        {comment.replies} replies
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ComponentShowcase>
    </div>
  );
}
