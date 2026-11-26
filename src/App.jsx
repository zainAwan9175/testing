import { useState } from 'react'

const TABS = ['Counter', 'Todos', 'Contact']

export default function App() {
  const [tab, setTab] = useState('Counter')

  return (
    <div className="app">
      <header className="header">
        <h1>React Demo App</h1>
        <nav className="tabs" aria-label="Sections">
          {TABS.map((t) => (
            <button
              key={t}
              className={t === tab ? 'tab active' : 'tab'}
              onClick={() => setTab(t)}
              data-testid={`tab-${t.toLowerCase()}`}
            >
              {t}
            </button>
          ))}
        </nav>
      </header>

      <main className="card">
        {tab === 'Counter' && <Counter />}
        {tab === 'Todos' && <Todos />}
        {tab === 'Contact' && <ContactForm />}
      </main>

      <footer className="footer">Demo app for testing · Vite + React</footer>
    </div>
  )
}

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <section>
      <h2>Counter</h2>
      <p className="count" data-testid="count">{count}</p>
      <div className="row">
        <button onClick={() => setCount((c) => c - 1)} data-testid="decrement">−1</button>
        <button onClick={() => setCount(0)} data-testid="reset" className="secondary">Reset</button>
        <button onClick={() => setCount((c) => c + 1)} data-testid="increment">+1</button>
      </div>
    </section>
  )
}

const FILTERS = {
  All: () => true,
  Active: (t) => !t.done,
  Done: (t) => t.done,
}

function Todos() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Write some tests', done: false },
    { id: 2, text: 'Run the app', done: true },
  ])
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('All')

  function addTodo(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos((ts) => [...ts, { id: Date.now(), text: trimmed, done: false }])
    setText('')
  }

  const toggle = (id) =>
    setTodos((ts) => ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  const remove = (id) => setTodos((ts) => ts.filter((t) => t.id !== id))

  const visible = todos.filter(FILTERS[filter])
  const remaining = todos.filter((t) => !t.done).length

  return (
    <section>
      <h2>Todos</h2>
      <form onSubmit={addTodo} className="row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New todo"
          data-testid="todo-input"
        />
        <button type="submit" data-testid="todo-add">Add</button>
      </form>

      <div className="row filters">
        {Object.keys(FILTERS).map((f) => (
          <button
            key={f}
            className={f === filter ? 'chip active' : 'chip'}
            onClick={() => setFilter(f)}
            data-testid={`filter-${f.toLowerCase()}`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="todo-list" data-testid="todo-list">
        {visible.map((t) => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              <span>{t.text}</span>
            </label>
            <button className="link" onClick={() => remove(t.id)} aria-label={`Delete ${t.text}`}>
              Delete
            </button>
          </li>
        ))}
        {visible.length === 0 && <li className="empty">Nothing here.</li>}
      </ul>
      <p className="muted" data-testid="todo-remaining">{remaining} item{remaining === 1 ? '' : 's'} left</p>
    </section>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  function validate() {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email'
    if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters'
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      setSubmitted(form)
      setForm({ name: '', email: '', message: '' })
    }
  }

  return (
    <section>
      <h2>Contact</h2>
      {submitted && (
        <div className="success" role="status" data-testid="form-success">
          Thanks, {submitted.name}! Your message was "sent" (nothing actually leaves the page).
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate className="stack">
        <Field label="Name" error={errors.name}>
          <input value={form.name} onChange={update('name')} data-testid="field-name" />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" value={form.email} onChange={update('email')} data-testid="field-email" />
        </Field>
        <Field label="Message" error={errors.message}>
          <textarea rows={4} value={form.message} onChange={update('message')} data-testid="field-message" />
        </Field>
        <button type="submit" data-testid="form-submit">Send</button>
      </form>
    </section>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {error && <small className="error">{error}</small>}
    </label>
  )
}
