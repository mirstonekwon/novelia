import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/userApi'

function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')
  const navigate = useNavigate()   // 코드로 페이지를 이동시키는 함수

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const data = await login(form)                       // { accessToken: "..." }
      localStorage.setItem('accessToken', data.accessToken) // 토큰 저장
      navigate('/me')                                       // 내 정보 페이지로 이동
    } catch (err) {
      setMessage('이메일 또는 비밀번호가 올바르지 않습니다.')
    }
  }

  return (
    <div>
      <h2>로그인</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" placeholder="이메일"
               value={form.email} onChange={handleChange} />
        <br />
        <input name="password" type="password" placeholder="비밀번호"
               value={form.password} onChange={handleChange} />
        <br />
        <button type="submit">로그인</button>
      </form>
      <p>{message}</p>
    </div>
  )
}

export default LoginPage