import Loader from '../components/Loader'
import ErrorState from '../components/ErrorState'
import { useApi } from '../hooks/useApi'

export default function LeaveCalendar() {
  const { data, loading, error, refetch } = useApi('/leave')

  if (loading) return <Loader />
  if (error) return <ErrorState message={error.message} onRetry={refetch} />
  if (!data) return null

  const { leaveBalance, leaveDates } = data

  return (
    <div className="card">
      <h2>Leave Calendar</h2>
      <div className="row gap">
        <div className="balance">
          <div className="balance-item">
            <div className="label">Casual</div>
            <div className="value">{leaveBalance.casual}</div>
          </div>
          <div className="balance-item">
            <div className="label">Sick</div>
            <div className="value">{leaveBalance.sick}</div>
          </div>
          <div className="balance-item">
            <div className="label">Earned</div>
            <div className="value">{leaveBalance.earned}</div>
          </div>
        </div>

        <div className="calendar-grid">
          {Array.from({ length: 35 }).map((_, i) => {
            const day = i + 1
            const dateStr = new Date(new Date().getFullYear(), new Date().getMonth(), day)
              .toISOString()
              .slice(0, 10)
            const isLeave = leaveDates.includes(dateStr)
            return (
              <div key={i} className={`calendar-cell ${isLeave ? 'leave' : ''}`}>
                {day}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
