import Loader from '../components/Loader'
import ErrorState from '../components/ErrorState'
import { useApi } from '../hooks/useApi'
import { format } from 'date-fns'

export default function Salary() {
  const { data, loading, error, refetch } = useApi('/salary/slips')

  if (loading) return <Loader />
  if (error) return <ErrorState message={error.message} onRetry={refetch} />
  if (!data) return null

  return (
    <div className="card">
      <h2>Salary Slips</h2>
      <div className="table responsive">
        <div className="thead">
          <div>Date</div>
          <div>Amount</div>
          <div>Action</div>
        </div>
        {data.map((slip) => (
          <div key={slip.id} className="tr">
            <div>{format(new Date(slip.date), 'PPP')}</div>
            <div>${slip.amount.toLocaleString()}</div>
            <div>
              <a href={slip.downloadUrl} download={`salary-slip-${slip.id}.txt`} className="button">
                Download
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
