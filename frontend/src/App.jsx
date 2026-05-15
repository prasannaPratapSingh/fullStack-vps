import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchUsers = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/v1/users')
      if (!response.ok) {
        throw new Error(`Failed to load users: ${response.status}`)
      }
      const data = await response.json()
      setUsers(data.users)
    } catch (err) {
      setError(err.message)
      setUsers([])
    } finally {
      setLoading(false)
    }
  }


  console.log(users);
  
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Users API Demo</h1>

      <div className="card user-panel">
        <button className="fetch-button" onClick={fetchUsers} disabled={loading}>
          {loading ? 'Loading users...' : 'Load users'}
        </button>

        {error && <p className="status error">{error}</p>}
        {!error && !loading && users.length === 0 && (
          <p className="status">No users loaded yet. Click the button to fetch users.</p>
        )}

        {users.length > 0 && (
          <div className="user-list">
            <h2>Users ({users.length})</h2>
            <ul>
              {users.map((user) => (
                <li key={user.id} className="user-item">
                  <strong>{user.name || user.username || `User ${user.id}`}</strong>
                  {user.email && <span>{user.email}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className="read-the-docs">
        This frontend calls <code>/api/v1/users</code> via the Vite proxy to backend port 3000.
      </p>
    </>
  )
}

export default App
