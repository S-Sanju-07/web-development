import { useState } from 'react'
import Loader from '../components/Loader'
import ErrorState from '../components/ErrorState'
import { useApi } from '../hooks/useApi'

export default function Timesheet() {
  const [range, setRange] = useState('daily')
  const { data, loading, error, refetch } = useApi(`/timesheet?range=${range}`)

  if (loading) return <Loader />
  if (error) return <ErrorState message={error.message} onRetry={refetch} />
  if (!data) return null

  return (
    <div className="card">
      <div className="row align-center space-between">
        <h2>Timesheet</h2>
        <div className="segmented">
          <button className={range === 'daily' ? 'active' : ''} onClick={() => setRange('daily')}>Daily</button>
          <button className={range === 'weekly' ? 'active' : ''} onClick={() => setRange('weekly')}>Weekly</button>
        </div>
      </div>

      <div className="table responsive">
        <div className="thead">
          {range === 'daily' ? (
            <>
              <div>Date</div>
              <div>Hours</div>
            </>
          ) : (
            <>
              <div>Week</div>
              <div>Hours</div>
            </>
          )}
        </div>

        {range === 'daily'
          ? data.map((d) => (
              <div key={d.date} className="tr">
                <div>{d.date}</div>
                <div>{d.hours}</div>
              </div>
            ))
          : data.map((w, idx) => (
              <div key={idx} className="tr">
                <div>
                  {w.weekStart} — {w.weekEnd}
                </div>
                <div>{w.hours}</div>
              </div>
            ))}
      </div>
    </div>
  )
}
