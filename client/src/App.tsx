import { useCallback, useEffect, useState, type FormEvent } from 'react'
import './App.css'

type Report = {
  id: number
  area: string
  description: string
  created_at: string
}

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
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ area, description }),
      })
      if (!response.ok) throw new Error(await getErrorMessage(response))
      setArea('')
      setDescription('')
      await loadReports()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit report')
    }
  }

  return (
    <main className="app">
      <h1>EMOP</h1>

      <form className="report-form" onSubmit={handleSubmit}>
        <label htmlFor="area">Area</label>
        <input
          id="area"
          value={area}
          onChange={(event) => setArea(event.target.value)}
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows={4}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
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
    </main>
  )
}

export default App
