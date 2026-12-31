import { useState } from 'react'
import { registerAuthor } from '../api/authorApi'

function AuthorRegisterPage({ onRegistered }) {
  const [penName, setPenName] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      onRegistered(await registerAuthor({ penName }))
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <div>
      <h2>작가 등록</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="필명 (12자 이하)" value={penName}
               onChange={(e) => setPenName(e.target.value)} />
        <button type="submit">등록</button>
      </form>
      <p>{message}</p>
    </div>
  )
}

export default AuthorRegisterPage