import Loader from '../components/Loader'
import ErrorState from '../components/ErrorState'
import { useApi } from '../hooks/useApi'

export default function Profile() {
  const { data, loading, error, refetch } = useApi('/profile')

  if (loading) return <Loader />
  if (error) return <ErrorState message={error.message} onRetry={refetch} />
  if (!data) return null

  return (
    <div className="card page-profile">
      <div className="profile">
        <img className="avatar" src={data.avatarUrl} alt={data.name} />
        <div className="profile-details">
          <h2>{data.name}</h2>
          <div className="muted">{data.role}</div>
          <a href={`mailto:${data.email}`} className="email">{data.email}</a>
        </div>
      </div>
    </div>
  )
}
