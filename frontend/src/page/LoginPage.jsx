import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/userApi'

function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')
  const navigate = useNavigate()   // 페이지 이동시키는 함수 반환
                                   // use로 시작하는 함수는 훅(Hook)이라 부르며 컴포넌트 함수 맨 위에서 호출해야함

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault() // form 태그의 기본 HTTP 요청 기능을 막고 fetch로 직접 요청 보냄(안막으면 submit 버튼 누르자마자 새로고침 일어나서 입력값 다 날아가고 fetch()도 동작 안할 가능성 있음)
    try {
      const data = await login(form)                       // { accessToken: "..." } 객체 반환
      localStorage.setItem('accessToken', data.accessToken) // localStorage : 브라우저에 내장된 기본 저장소(접속한 유저의 pc에 저장됨), 새로고침하거나 브라우저 껐다 켜도 값 유지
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