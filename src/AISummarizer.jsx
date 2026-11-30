import { useState } from 'react'
import './App.css'
const API_URL = import.meta.env.VITE_API_URL

function AISummarizer() {
    const [text, setText] = useState('')
    const [summary, setSummary] = useState('')
    const [loading, setLoading] = useState(false)
    const [users, setUsers] = useState([])
    const [usersLoading, setUsersLoading] = useState(false)
    const [usersError, setUsersError] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [showCount, setShowCount] = useState(false)
    const [countText, setCountText] = useState('')

    const getUsers = async () => {
        setUsersLoading(true)
        setUsersError('')
        setUsers([])

        try {
            const response = await fetch(
                'https://jsonplaceholder.typicode.com/users'
            )

            if (!response.ok) {
                throw new Error('Failed to fetch users')
            }

            let data

            try {
                data = await response.json()
            } catch {
                throw new Error('Invalid server response. Please try again.')
            }
            setUsers(data)

        } catch (error) {
            setUsersError(error.message)

        } finally {
            setUsersLoading(false)
        }
    }

    const handleSummarize = async () => {
        if (!text.trim()) {
            setSummary('')
            setSuccess('')
            setError('Please enter some text.')
            return
        }

        if (text.trim().length < 20) {
            setSummary('')
            setSuccess('')
            setError('Please enter at least 20 characters.')
            return
        }
        if (!API_URL) {
            setError('API URL is not configured. Please try again later.')
            return
        }
        setLoading(true)
        setSummary('')
        setError('')
        setSuccess('')

        try {
            const response = await fetch(
                `${API_URL}/summarize`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        text: text
                    })
                }
            )

            let data

            try {
                data = await response.json()
            } catch {
                throw new Error('Invalid server response. Please try again.')
            }

            if (!response.ok) {
                throw new Error(data.error || 'Failed to summarize')
            }

            setSummary(data.summary)
            setSuccess('Summary generated successfully!')

        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }
    const handleClear = () => {
        setText('')
        setSummary('')
        setUsers([])
        setUsersError('')
        setError('')
        setSuccess('')
        setShowCount(false)
        setCountText('')
    }

    return (
        <div>
            <h1>AI Text Summarizer</h1>

            <textarea
                placeholder="Enter your text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                onBlur={() => {
                    setCountText(text)
                    setShowCount(true)
                }}
                rows={5}
                cols={40}
            />

            {showCount && (
                <p>Characters: {countText.length}</p>
            )}
            {showCount && (
                <p>
                    Words: {countText.trim() ? countText.trim().split(/\s+/).length : 0}
                </p>
            )}
            <br />

            <button onClick={handleSummarize} disabled={loading} className="btn btn-primary m2">
                {loading ? 'Summarizing...' : 'Summarize'}
            </button>
            <button
                onClick={handleClear}
                disabled={loading}
                className="btn btn-primary m2"
            >
                Clear
            </button>
            <button onClick={getUsers} disabled={usersLoading} className="btn btn-primary">
                {usersLoading ? 'Loading...' : 'Get Users'}
            </button>
            {usersLoading && <p>Loading users...</p>}
            {usersError && <p>{usersError}</p>}
            <br />
            {users.length > 0 && (
                <>
                    <h2>Users List</h2>
                    {users.map((user) => (
                        <div key={user.id}>
                            <p>{user.name}</p>
                            <p>{user.email}</p>
                        </div>
                    ))}
                </>
            )}
            {success && (
                <p className="text-success">
                    {success}
                </p>
            )}
            {summary && (
                <>
                    <h2>Summary</h2>
                    <p>{summary}</p>
                </>
            )}

            {error && (
                <p className="text-danger">
                    {error}
                </p>
            )}
        </div>
    )
}

export default AISummarizer