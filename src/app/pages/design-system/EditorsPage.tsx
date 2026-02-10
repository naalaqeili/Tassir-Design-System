import { Edit, Code, FileText } from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";
import { useState } from "react";

export default function EditorsPage() {
  const [richText, setRichText] = useState("");
  const [markdown, setMarkdown] = useState("# Hello World\n\nThis is **bold** and this is *italic*.");

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Editors</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          Rich text, markdown, and code editor components.
        </p>
      </div>

      <ComponentShowcase title="Rich Text Editor" description="WYSIWYG text editing interface" icon={Edit}>
        <div className="tassir-card p-6 space-y-4">
          <div className="flex gap-2 pb-3 border-b" style={{ borderColor: 'var(--tassir-glass-border)' }}>
            {['B', 'I', 'U', 'S'].map((btn) => (
              <button
                key={btn}
                className="w-8 h-8 rounded font-bold tassir-glass hover:shadow-md transition-all"
                style={{ color: 'var(--tassir-navy)' }}
              >
                {btn}
              </button>
            ))}
            <div className="w-px h-8" style={{ background: 'var(--tassir-glass-border)' }} />
            {['Left', 'Center', 'Right'].map((align) => (
              <button
                key={align}
                className="px-3 h-8 rounded text-xs tassir-glass hover:shadow-md transition-all"
                style={{ color: 'var(--tassir-navy)' }}
              >
                {align}
              </button>
            ))}
          </div>
          <textarea
            value={richText}
            onChange={(e) => setRichText(e.target.value)}
            placeholder="Start typing your content..."
            rows={8}
            className="w-full px-4 py-3 rounded-lg tassir-glass resize-none"
            style={{ color: 'var(--tassir-text-primary)' }}
          />
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Markdown Editor" description="Markdown editing with live preview" icon={FileText}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="tassir-card p-6 space-y-3">
            <h3 style={{ color: 'var(--tassir-navy)' }}>Markdown Input</h3>
            <textarea
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              rows={10}
              className="w-full px-4 py-3 rounded-lg tassir-glass font-mono text-sm resize-none"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
          </div>
          <div className="tassir-card p-6 space-y-3">
            <h3 style={{ color: 'var(--tassir-navy)' }}>Preview</h3>
            <div className="prose" style={{ color: 'var(--tassir-text-primary)' }}>
              <h1>Hello World</h1>
              <p>This is <strong>bold</strong> and this is <em>italic</em>.</p>
            </div>
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Code Editor" description="Syntax-highlighted code editing" icon={Code}>
        <div className="tassir-card p-0 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3" style={{ background: 'var(--tassir-navy)' }}>
            <div className="flex gap-1.5">
              {['#FF5F56', '#FFBD2E', '#27C93F'].map((color) => (
                <div key={color} className="w-3 h-3 rounded-full" style={{ background: color }} />
              ))}
            </div>
            <span className="text-sm text-white ml-2">example.tsx</span>
          </div>
          <div className="p-6" style={{ background: '#1e1e1e' }}>
            <pre className="text-sm font-mono text-white overflow-x-auto">
              <code>{`export function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="tassir-card"
    >
      {children}
    </button>
  );
}`}</code>
            </pre>
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}
