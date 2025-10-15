import Loader from '../components/Loader'
import ErrorState from '../components/ErrorState'
import { useApi } from '../hooks/useApi'

export default function Loans() {
  const { data, loading, error, refetch } = useApi('/loans')

  if (loading) return <Loader />
  if (error) return <ErrorState message={error.message} onRetry={refetch} />
  if (!data) return null

  return (
    <div className="card">
      <h2>Loans</h2>
      <div className="table responsive">
        <div className="thead">
          <div>Type</div>
          <div>Amount</div>
          <div>Status</div>
          <div>EMI</div>
        </div>
        {data.map((loan) => (
          <div key={loan.id} className="tr">
            <div>{loan.type}</div>
            <div>${loan.amount.toLocaleString()}</div>
            <div>
              <span className={`badge ${loan.status === 'Active' ? 'success' : 'muted'}`}>{loan.status}</span>
            </div>
            <div>${loan.emi.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
