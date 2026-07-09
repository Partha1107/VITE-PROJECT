import { useEffect, useState } from 'react'
import './App.css'

const INITIAL_TASKS = [
  { id: 1, text: 'Review project roadmap', done: false },
  { id: 2, text: 'Finish React workshop module', done: true },
  { id: 3, text: 'Plan weekend workout', done: false },
]

const SCHEDULE = [
  { time: '09:00', title: 'Team standup', tag: 'Work' },
  { time: '12:30', title: 'Lunch break', tag: 'Personal' },
  { time: '15:00', title: 'Code review session', tag: 'Work' },
  { time: '18:00', title: 'Evening walk', tag: 'Health' },
]

const QUICK_LINKS = [
  { label: 'GitHub', url: 'https://github.com', icon: '⌘' },
  { label: 'Notion', url: 'https://notion.so', icon: '◈' },
  { label: 'Gmail', url: 'https://mail.google.com', icon: '✉' },
  { label: 'Calendar', url: 'https://calendar.google.com', icon: '📅' },
]

const STATS = [
  { label: 'Tasks done', value: '12', change: '+3 today', positive: true },
  { label: 'Focus hours', value: '4.5h', change: 'On track', positive: true },
  { label: 'Streak', value: '7 days', change: 'Keep it up!', positive: true },
  { label: 'Goals', value: '3/5', change: '2 remaining', positive: false },
]

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function formatDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatTime(date) {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

function App() {
  const [now, setNow] = useState(new Date())
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('dashboard-tasks')
    return saved ? JSON.parse(saved) : INITIAL_TASKS
  })
  const [newTask, setNewTask] = useState('')

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem('dashboard-tasks', JSON.stringify(tasks))
  }, [tasks])

  const completedCount = tasks.filter((t) => t.done).length

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )
  }

  function addTask(e) {
    e.preventDefault()
    const text = newTask.trim()
    if (!text) return
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text, done: false },
    ])
    setNewTask('')
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">◆</span>
          <span className="brand-text">My Dashboard</span>
        </div>
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active" aria-current="page">
            <span className="nav-icon">▣</span>
            Overview
          </a>
          <a href="#" className="nav-item">
            <span className="nav-icon">☑</span>
            Tasks
          </a>
          <a href="#" className="nav-item">
            <span className="nav-icon">◷</span>
            Calendar
          </a>
          <a href="#" className="nav-item">
            <span className="nav-icon">⚙</span>
            Settings
          </a>
        </nav>
      </aside>

      <main className="main">
        <header className="header">
          <div>
            <h1>{getGreeting()}, Ashwin</h1>
            <p className="header-date">{formatDate(now)}</p>
          </div>
          <div className="header-clock">{formatTime(now)}</div>
        </header>

        <section className="stats-grid">
          {STATS.map((stat) => (
            <article key={stat.label} className="stat-card">
              <p className="stat-label">{stat.label}</p>
              <p className="stat-value">{stat.value}</p>
              <p className={`stat-change ${stat.positive ? 'positive' : ''}`}>
                {stat.change}
              </p>
            </article>
          ))}
        </section>

        <section className="content-grid">
          <article className="panel panel-tasks">
            <div className="panel-header">
              <h2>My Tasks</h2>
              <span className="badge">
                {completedCount}/{tasks.length} done
              </span>
            </div>
            <form className="task-form" onSubmit={addTask}>
              <input
                type="text"
                placeholder="Add a new task..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
              />
              <button type="submit">Add</button>
            </form>
            <ul className="task-list">
              {tasks.map((task) => (
                <li key={task.id} className={task.done ? 'done' : ''}>
                  <label>
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => toggleTask(task.id)}
                    />
                    <span>{task.text}</span>
                  </label>
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => deleteTask(task.id)}
                    aria-label="Delete task"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </article>

          <article className="panel panel-schedule">
            <div className="panel-header">
              <h2>Today's Schedule</h2>
            </div>
            <ul className="schedule-list">
              {SCHEDULE.map((item) => (
                <li key={item.time + item.title}>
                  <span className="schedule-time">{item.time}</span>
                  <div className="schedule-details">
                    <p>{item.title}</p>
                    <span className="tag">{item.tag}</span>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className="panel panel-links">
            <div className="panel-header">
              <h2>Quick Links</h2>
            </div>
            <div className="links-grid">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="link-card"
                >
                  <span className="link-icon">{link.icon}</span>
                  {link.label}
                </a>
              ))}
            </div>
          </article>

          <article className="panel panel-progress">
            <div className="panel-header">
              <h2>Weekly Goals</h2>
            </div>
            <div className="goals">
              <div className="goal">
                <div className="goal-header">
                  <span>Learn React hooks</span>
                  <span>80%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '80%' }} />
                </div>
              </div>
              <div className="goal">
                <div className="goal-header">
                  <span>Exercise 4× this week</span>
                  <span>50%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '50%' }} />
                </div>
              </div>
              <div className="goal">
                <div className="goal-header">
                  <span>Read 2 chapters</span>
                  <span>100%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill complete" style={{ width: '100%' }} />
                </div>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  )
}

export default App
