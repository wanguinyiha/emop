<<<<<<< HEAD
import { useEffect, useState, type FormEvent } from 'react'
import './App.css'

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')

=======
import { useCallback, useEffect, useState, type FormEvent } from 'react'
import './App.css'

>>>>>>> 7c3f9f23cfeb309e22ba5180b2944157bbf8f5ff
type Report = {
  id: number
  area: string
  description: string
  created_at: string
}

<<<<<<< HEAD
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
=======
const API_URL = import.meta.env.VITE_API_URL

async function getErrorMessage(response: Response) {
  try {
    const data = (await response.json()) as { error?: string }
    if (data.error) return data.error
  } catch {
    return `Request failed (${response.status})`
  }
  return `Request failed (${response.status})`
}

function App() {
  const [area, setArea] = useState('')
  const [description, setDescription] = useState('')
  const [reports, setReports] = useState<Report[]>([])
  const [error, setError] = useState('')

  const loadReports = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/reports`)
      if (!response.ok) throw new Error(await getErrorMessage(response))
      setReports((await response.json()) as Report[])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load reports')
    }
  }, [])

  useEffect(() => {
    void loadReports()
  }, [loadReports])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    try {
      const response = await fetch(`${API_URL}/reports`, {
>>>>>>> 7c3f9f23cfeb309e22ba5180b2944157bbf8f5ff
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ area, description }),
      })
<<<<<<< HEAD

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
=======
      if (!response.ok) throw new Error(await getErrorMessage(response))
      setArea('')
      setDescription('')
      await loadReports()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit report')
>>>>>>> 7c3f9f23cfeb309e22ba5180b2944157bbf8f5ff
    }
  }

  return (
<<<<<<< HEAD
    <main className="page">
      <h1>EMOP</h1>
      <p className="subtitle">Report an issue in your area and see what others have reported.</p>
=======
    <main className="app">
      <h1>EMOP</h1>
>>>>>>> 7c3f9f23cfeb309e22ba5180b2944157bbf8f5ff

      <form className="report-form" onSubmit={handleSubmit}>
        <label htmlFor="area">Area</label>
        <input
          id="area"
<<<<<<< HEAD
          type="text"
          value={area}
          onChange={(event) => setArea(event.target.value)}
          placeholder="e.g. Hostel Block C"
=======
          value={area}
          onChange={(event) => setArea(event.target.value)}
          required
>>>>>>> 7c3f9f23cfeb309e22ba5180b2944157bbf8f5ff
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows={4}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
<<<<<<< HEAD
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
=======
          required
        />

        <button type="submit">Submit</button>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </form>

      <section className="reports">
        <h2>Reports</h2>
        {reports.length === 0 ? (
          <p className="empty">No reports yet.</p>
        ) : (
          <ul className="report-list">
            {reports.map((report) => (
              <li className="report" key={report.id}>
                <h3>{report.area}</h3>
                <p>{report.description}</p>
                <time dateTime={report.created_at}>
                  {new Date(report.created_at).toLocaleString()}
                </time>
              </li>
            ))}
          </ul>
        )}
      </section>
>>>>>>> 7c3f9f23cfeb309e22ba5180b2944157bbf8f5ff
    </main>
  )
}

export default App
