import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMyAuthor } from '../api/authorApi'
import AuthorRegisterPage from './AuthorRegisterPage'
import AuthorHomePage from './AuthorHomePage'

function AuthorPage() {
  const [author, setAuthor] = useState(undefined)  // undefined: 확인 중
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    getMyAuthor()
      .then(setAuthor)
      .catch((err) => {
        if (err.status === 401 || err.status === 403) navigate('/login')
        else setMessage(err.message)
      })
  }, [navigate])

  if (message) return <p>{message}</p>
  if (author === undefined) return <p>불러오는 중...</p>
  if (author === null) return <AuthorRegisterPage onRegistered={setAuthor} />
  return <AuthorHomePage author={author} />
}

export default AuthorPage