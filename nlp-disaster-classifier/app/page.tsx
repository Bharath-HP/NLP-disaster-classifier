'use client'

import { useMemo, useState } from 'react'
import {
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  CircleHelp,
  Database,
  FileText,
  Filter,
  FlaskConical,
  Gauge,
  GitBranch,
  LayoutDashboard,
  Play,
  Search,
  Settings2,
  Sparkles,
  Terminal,
  Upload,
} from 'lucide-react'

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Dataset', icon: Database },
  { label: 'Preprocessing', icon: Settings2 },
  { label: 'Features', icon: FlaskConical },
  { label: 'Models', icon: GitBranch },
  { label: 'Evaluation', icon: BarChart3 },
]

const stages = [
  { title: 'Load dataset', detail: '7,613 rows imported', status: 'done' },
  { title: 'Clean text', detail: 'URLs and punctuation removed', status: 'done' },
  { title: 'Tokenize', detail: 'Average 14.2 tokens / document', status: 'done' },
  { title: 'Vectorize', detail: 'TF-IDF · 5,000 features', status: 'active' },
  { title: 'Train model', detail: 'Waiting for pipeline run', status: 'next' },
]

const models = [
  { name: 'Logistic Regression', accuracy: '82.4%', precision: '0.81', recall: '0.80', f1: '0.80', selected: true },
  { name: 'Naive Bayes', accuracy: '79.6%', precision: '0.78', recall: '0.77', f1: '0.77' },
  { name: 'Random Forest', accuracy: '81.1%', precision: '0.80', recall: '0.79', f1: '0.79' },
]

function Metric({ label, value, change }: { label: string; value: string; change?: string }) {
  return (
    <div className="metric-card">
      <span className="eyebrow">{label}</span>
      <strong>{value}</strong>
      {change && <span className="metric-change">{change}</span>}
    </div>
  )
}

export default function Page() {
  const [activeNav, setActiveNav] = useState('Overview')
  const [query, setQuery] = useState('')
  const [running, setRunning] = useState(false)
  const [dataset, setDataset] = useState('Disaster Tweets')

  const filteredModels = useMemo(
    () => models.filter((model) => model.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  )

  function runPipeline() {
    setRunning(true)
    window.setTimeout(() => setRunning(false), 1800)
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><Sparkles size={15} /></span><span>textlab</span></div>
        <div className="workspace-label">WORKSPACE <ChevronDown size={13} /></div>
        <div className="workspace-select"><div className="dataset-dot" /> NLP Classification <ChevronDown size={14} /></div>
        <nav aria-label="Project navigation">
          <p className="nav-heading">PROJECT</p>
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${activeNav === label ? 'active' : ''}`} onClick={() => setActiveNav(label)}>
              <Icon size={17} /><span>{label}</span>{label === 'Evaluation' && <span className="nav-badge">3</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><BookOpen size={17} /><span>Documentation</span></button>
          <button className="nav-item"><CircleHelp size={17} /><span>Help center</span></button>
          <div className="profile"><span className="avatar">AK</span><span><b>Alex Kim</b><small>Student account</small></span><ChevronDown size={14} /></div>
        </div>
      </aside>

      <section className="content-wrap">
        <header className="topbar">
          <div className="breadcrumbs"><span>Projects</span><span>/</span><strong>NLP Classification</strong></div>
          <div className="top-actions"><span className="saved"><Check size={14} /> Saved just now</span><button className="icon-button" aria-label="Search"><Search size={18} /></button><button className="help-button">?</button></div>
        </header>
        <div className="page-content">
          <div className="page-heading"><div><p className="kicker">NATURAL LANGUAGE PROCESSING / PROJECT 01</p><h1>Text classification workspace</h1><p className="subtitle">Build, train, and evaluate a model that understands real-world text.</p></div><button className="run-button" onClick={runPipeline}><Play size={16} fill="currentColor" /> {running ? 'Running pipeline…' : 'Run pipeline'}</button></div>
          <div className="control-row"><div className="control-group"><label htmlFor="dataset">Dataset</label><div className="select-wrap"><FileText size={15} /><select id="dataset" value={dataset} onChange={(e) => setDataset(e.target.value)}><option>Disaster Tweets</option><option>Movie Reviews</option><option>News Headlines</option></select><ChevronDown size={14} /></div></div><div className="control-group"><label>Task</label><div className="task-pill"><Filter size={14} /> Binary classification</div></div><div className="control-group"><label>Last run</label><span className="last-run">Today, 10:42 AM</span></div></div>

          <div className="metrics-grid"><Metric label="Documents" value="7,613" change="+12.8% from sample" /><Metric label="Vocabulary" value="18,492" change="After preprocessing" /><Metric label="Accuracy" value="82.4%" change="↑ 4.1% vs baseline" /><Metric label="F1 score" value="0.80" change="Validation set" /></div>

          <div className="section-grid">
            <section className="panel pipeline-panel"><div className="panel-header"><div><p className="eyebrow">WORKFLOW</p><h2>Pipeline progress</h2></div><span className="status-dot"><i /> Ready</span></div><div className="pipeline-list">{stages.map((stage, index) => <div className="pipeline-stage" key={stage.title}><div className={`stage-icon ${stage.status}`}>{stage.status === 'done' ? <Check size={14} /> : stage.status === 'active' ? <span className="spinner" /> : <span>{index + 1}</span>}</div><div className="stage-copy"><strong>{stage.title}</strong><span>{stage.detail}</span></div>{index < stages.length - 1 && <div className="stage-line" />}</div>)}</div><button className="text-button">Open pipeline editor <span>→</span></button></section>
            <section className="panel feature-panel"><div className="panel-header"><div><p className="eyebrow">FEATURE SPACE</p><h2>Top signals</h2></div><button className="more-button">View all <span>→</span></button></div><div className="signal-list"><div className="signal-row"><span>1</span><b>ablaze</b><div className="bar"><i style={{ width: '92%' }} /></div><em>0.92</em></div><div className="signal-row"><span>2</span><b>emergency</b><div className="bar"><i style={{ width: '78%' }} /></div><em>0.78</em></div><div className="signal-row"><span>3</span><b>evacuate</b><div className="bar"><i style={{ width: '66%' }} /></div><em>0.66</em></div><div className="signal-row"><span>4</span><b>damage</b><div className="bar"><i style={{ width: '54%' }} /></div><em>0.54</em></div><div className="signal-row"><span>5</span><b>survivors</b><div className="bar"><i style={{ width: '47%' }} /></div><em>0.47</em></div></div><div className="feature-foot"><span><span className="legend-dot teal" /> Positive signal</span><span><span className="legend-dot coral" /> Negative signal</span></div></section>
          </div>

          <section className="panel models-panel"><div className="panel-header"><div><p className="eyebrow">MODEL BENCHMARK</p><h2>Compare performance</h2></div><div className="table-actions"><div className="table-search"><Search size={15} /><input aria-label="Filter models" placeholder="Filter models" value={query} onChange={(e) => setQuery(e.target.value)} /></div><button className="outline-button"><Upload size={15} /> Export</button></div></div><div className="table-scroll"><table><thead><tr><th>Model</th><th>Accuracy</th><th>Precision</th><th>Recall</th><th>F1 score</th><th>Runtime</th></tr></thead><tbody>{filteredModels.map((model) => <tr key={model.name} className={model.selected ? 'selected-row' : ''}><td><span className="model-name">{model.selected && <span className="selected-check"><Check size={11} /></span>}{model.name}</span></td><td><b>{model.accuracy}</b></td><td>{model.precision}</td><td>{model.recall}</td><td>{model.f1}</td><td>{model.selected ? '1.24s' : model.name === 'Naive Bayes' ? '0.38s' : '3.82s'}</td></tr>)}</tbody></table></div></section>
          <footer><span><Terminal size={14} /> Python 3.11 · scikit-learn 1.4</span><span>Autosaved <span className="footer-dot" /></span></footer>
        </div>
      </section>
    </main>
  )
}
