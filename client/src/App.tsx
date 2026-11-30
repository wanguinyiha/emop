import { useEffect, useState, type FormEvent } from 'react'
import './App.css'

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')

type Report = {
  id: number
  area: string
  description: string
  created_at: string
}

function formatDate(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString()
}

function App() {
  const [reports, setReports] = useState<Report[]>([])
  const [area, setArea] = useState('')
  const [description, setDescription] = useState('')
  const [formError, setFormError] = useState('')
  const [listError, setListError] = useState('')
  const [loading, setLoading] = useState(true)

  async function loadReports() {
    try {
      const res = await fetch(`${API_URL}/reports`)
      if (!res.ok) throw new Error(`Status ${res.status}`)
      const data: Report[] = await res.json()
      setReports(data)
      setListError('')
    } catch {
      setListError('Could not load reports from the server.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadReports()
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')

    try {
      const res = await fetch(`${API_URL}/reports`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ area, description }),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => null)
        setFormError(body?.error || 'Something went wrong')
        return
      }

      setArea('')
      setDescription('')
      await loadReports()
    } catch {
      setFormError('Could not reach the server.')
    }
  }

  return (
    <main className="page">
      <h1>EMOP</h1>
      <p className="subtitle">Report an issue in your area and see what others have reported.</p>

      <form className="report-form" onSubmit={handleSubmit}>
        <label htmlFor="area">Area</label>
        <input
          id="area"
          type="text"
          value={area}
          onChange={(event) => setArea(event.target.value)}
          placeholder="e.g. Hostel Block C"
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows={4}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Describe the issue"
        />

        <button type="submit">Submit</button>

        {formError && <p className="error">{formError}</p>}
      </form>

      <h2>Reports</h2>

      {loading && <p className="muted">Loading reports...</p>}
      {!loading && listError && <p className="error">{listError}</p>}
      {!loading && !listError && reports.length === 0 && (
        <p className="muted">No reports yet.</p>
      )}

      <ul className="report-list">
        {reports.map((report) => (
          <li key={report.id} className="report">
            <div className="report-header">
              <strong>{report.area}</strong>
              <time dateTime={report.created_at}>{formatDate(report.created_at)}</time>
            </div>
            <p>{report.description}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
