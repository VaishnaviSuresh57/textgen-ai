import { useEffect, useMemo, useState } from 'react'
import {
  Sparkles, WandSparkles, Copy, Download, Clock3, Trash2, FileText,
  Mail, Share2, AlignLeft, BookOpen, ChevronDown, LoaderCircle,
  Check, Menu, X, Plus, History, Zap
} from 'lucide-react'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/$/, '')
const types = [
  { id: 'general', name: 'General writing', icon: WandSparkles, desc: 'Create content from any idea' },
  { id: 'blog', name: 'Blog article', icon: BookOpen, desc: 'Write engaging blog posts' },
  { id: 'email', name: 'Email', icon: Mail, desc: 'Draft professional emails' },
  { id: 'social', name: 'Social media', icon: Share2, desc: 'Create posts and captions' },
  { id: 'paragraph', name: 'Paragraph', icon: AlignLeft, desc: 'Explain a topic clearly' },
  { id: 'summary', name: 'Summarizer', icon: FileText, desc: 'Summarize pasted content' }
]
const starter = [
  'Write a LinkedIn post about learning Python',
  'Explain machine learning in simple words',
  'Draft an email requesting an internship'
]
const readHistory = () => {
  try { return JSON.parse(localStorage.getItem('textgen-history') || '[]') }
  catch { return [] }
}

export default function App() {
  const [activeType, setActiveType] = useState('general')
  const [prompt, setPrompt] = useState('')
  const [tone, setTone] = useState('Professional')
  const [length, setLength] = useState('Medium')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [history, setHistory] = useState(readHistory)
  const [copied, setCopied] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem('textgen-history', JSON.stringify(history.slice(0, 40)))
  }, [history])

  const selectedType = useMemo(() => types.find(t => t.id === activeType), [activeType])

  async function generate() {
    if (!prompt.trim()) { setError('Please enter what you want to generate.'); return }
    setLoading(true); setError(''); setResult('')
    try {
      const response = await fetch(`${API_BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompt.trim(), type: activeType, tone, length })
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`)
      setResult(data.generated_text || '')
      setHistory(prev => [{
        id: Date.now(), prompt: prompt.trim(), output: data.generated_text || '',
        type: activeType, tone, createdAt: new Date().toISOString()
      }, ...prev].slice(0, 40))
    } catch (e) {
      setError(e.message || 'Something went wrong. Please try again.')
    } finally { setLoading(false) }
  }

  async function copyText() {
    if (!result) return
    try { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 1600) }
    catch { setError('Clipboard access failed. Please select and copy the text manually.') }
  }

  function downloadText() {
    if (!result) return
    const blob = new Blob([result], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'textgen-ai-output.txt'; a.click()
    URL.revokeObjectURL(url)
  }

  function openHistory(item) {
    setPrompt(item.prompt); setResult(item.output); setActiveType(item.type || 'general')
    setTone(item.tone || 'Professional'); setError(''); setSidebarOpen(false)
  }

  function clearAll() {
    if (window.confirm('Delete all generation history from this browser?')) setHistory([])
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand"><div className="brand-icon"><Sparkles size={19}/></div><span>TextGen<span className="brand-accent"> AI</span></span><button className="mobile-close" onClick={() => setSidebarOpen(false)}><X/></button></div>
        <button className="new-btn" onClick={() => { setPrompt(''); setResult(''); setError(''); setSidebarOpen(false) }}><Plus size={17}/> New generation</button>
        <div className="side-label">WORKSPACE</div>
        <div className="side-link active"><WandSparkles size={17}/> AI Writer</div>
        <div className="side-label history-label"><span>RECENT HISTORY</span><button title="Clear history" onClick={clearAll}><Trash2 size={14}/></button></div>
        <div className="history-list">
          {history.length === 0 && <p className="empty-history">Your generated content will appear here.</p>}
          {history.map(item => <button className="history-item" key={item.id} onClick={() => openHistory(item)}><Clock3 size={14}/><span>{item.prompt}</span></button>)}
        </div>
        <div className="sidebar-bottom"><div className="profile-avatar">TG</div><div><strong>TextGen AI</strong><small>Personal workspace</small></div><span className="online-dot"/></div>
      </aside>

      {sidebarOpen && <button className="scrim" onClick={() => setSidebarOpen(false)} aria-label="Close menu"/>}
      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setSidebarOpen(true)}><Menu/></button>
          <div className="breadcrumb">Workspace <span>/</span> <b>AI Writer</b></div>
          <div className="top-status"><span className="status-dot"/> AI engine ready</div>
        </header>

        <div className="content">
          <section className="hero">
            <div className="eyebrow"><Sparkles size={14}/> YOUR AI WRITING ASSISTANT</div>
            <h1>Turn your ideas into <span>words.</span></h1>
            <p>Generate clear, creative and engaging content in seconds.</p>
          </section>

          <section className="workspace-grid">
            <div className="left-column">
              <div className="panel">
                <div className="panel-heading"><div><span className="step">01</span><div><h2>Choose a template</h2><p>What would you like to create?</p></div></div></div>
                <div className="template-grid">
                  {types.map(t => {
                    const Icon = t.icon
                    return <button key={t.id} className={`template-card ${activeType === t.id ? 'selected' : ''}`} onClick={() => setActiveType(t.id)}>
                      <span className="template-icon"><Icon size={18}/></span><span className="template-name">{t.name}</span><span className="template-desc">{t.desc}</span>
                    </button>
                  })}
                </div>
              </div>

              <div className="panel prompt-panel">
                <div className="panel-heading"><div><span className="step">02</span><div><h2>Describe your idea</h2><p>Give the AI some context and instructions.</p></div></div></div>
                <textarea value={prompt} onChange={e => setPrompt(e.target.value)} maxLength={8000}
                  placeholder="Example: Write a LinkedIn post about my journey learning Python and machine learning. Keep it engaging and beginner-friendly..." />
                <div className="prompt-footer"><span>{prompt.length.toLocaleString()} / 8,000 characters</span><button className="clear-prompt" onClick={() => setPrompt('')}>Clear</button></div>
                <div className="suggestions"><span>Try:</span>{starter.map(s => <button key={s} onClick={() => setPrompt(s)}>{s}</button>)}</div>
              </div>

              <div className="panel settings-panel">
                <div className="panel-heading"><div><span className="step">03</span><div><h2>Customize output</h2><p>Choose your preferred writing style.</p></div></div></div>
                <div className="settings-row">
                  <label>Writing tone<select value={tone} onChange={e => setTone(e.target.value)}><option>Professional</option><option>Friendly</option><option>Formal</option><option>Creative</option><option>Simple</option></select></label>
                  <label>Content length<select value={length} onChange={e => setLength(e.target.value)}><option>Short</option><option>Medium</option><option>Long</option></select></label>
                </div>
                <button className="generate-btn" onClick={generate} disabled={loading || !prompt.trim()}>
                  {loading ? <><LoaderCircle className="spin" size={18}/> Generating...</> : <><Sparkles size={18}/> Generate content <span>→</span></>}
                </button>
                <p className="secure-note"><Zap size={13}/> Powered by Gemini AI · Your API key stays on the server</p>
              </div>
            </div>

            <div className="right-column">
              <div className="panel output-panel">
                <div className="output-heading"><div><span className="output-icon"><WandSparkles size={17}/></span><div><h2>Generated content</h2><p>Your result will appear here</p></div></div>
                  {result && <div className="output-actions"><button onClick={copyText} title="Copy"><Copy size={16}/></button><button onClick={downloadText} title="Download"><Download size={16}/></button></div>}
                </div>
                {error && <div className="error-box">{error}</div>}
                {loading ? <div className="loading-state"><div className="loading-orb"><Sparkles size={24}/></div><strong>Creating your content...</strong><span>Our AI is working on your request.</span><div className="loading-bar"><i/></div></div>
                  : result ? <div className="result-wrap"><div className="result-meta"><span>{selectedType?.name || 'Generated text'}</span><span>{result.trim().split(/\s+/).filter(Boolean).length} words</span></div><article className="result-text">{result}</article><button className="copy-wide" onClick={copyText}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? 'Copied to clipboard' : 'Copy content'}</button></div>
                  : <div className="empty-output"><div className="empty-art"><FileText size={29}/><Sparkles size={17}/></div><strong>Ready when you are</strong><p>Choose a template, describe your idea, and hit generate. Your AI-written content will show up here.</p></div>}
              </div>
              <div className="tip-card"><div className="tip-icon"><Sparkles size={17}/></div><div><strong>Pro tip</strong><p>Be specific with your prompt. Include your audience, purpose and key points to get better results.</p></div></div>
            </div>
          </section>
          <footer>TextGen AI <span>·</span> Built for better writing <span>·</span> AI can make mistakes, so review important content.</footer>
        </div>
      </main>
    </div>
  )
}
