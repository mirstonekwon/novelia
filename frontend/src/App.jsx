import { useState } from 'react' // react 라이브러리로 부터 useState 함수를 가져옴
                                  // useState : 상태를 선언하는 함수(2가지 : 상태 값, set 함수 를 반환)
function App() { // main.jsx에서 사용하는 App 컴포넌트 정의
  const [form, setForm] = useState({ email: '', password: '', nickname: '' }) //form 객체, setForm 함수를 useState를 사용해 선언함(setForm 실행 감지되면 자동으로 App() 함수가 재실행되고 화면이 다시 그려짐)
  const [message, setMessage] = useState('')

  // 입력할 때마다 form 상태를 갱신
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // 가입 버튼을 누르면 서버로 요청
  const handleSubmit = async (e) => { //async : 비동기 함수 정의(함수 실행 완료하지 않아도 밖에서 다른 작업 가능)
    e.preventDefault() // 페이지 새로고침 방지
    try {
      const res = await fetch('/api/users/signup', { //await : fetch() 함수 완료될 때까지 이후 async 함수 코드 실행 대기함
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form), // js 객체를 Json 문자열로 변환하는 함수 (반대로 변환 : JSON.parse(text))
      })

      if (res.ok) {
        const id = await res.json()
        setMessage(`가입 성공! (id: ${id})`)
      } else {
        setMessage(`가입 실패 (상태 코드: ${res.status})`)
      }
    } catch (err) {
      setMessage('서버에 연결할 수 없습니다.')
    }
  }

  return (
    <div style={{ maxWidth: 320, margin: '40px auto' }}>
      <h2>회원가입</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" placeholder="이메일" //name 속성은 js코드에서 input 태그 식별에 사용됨
               value={form.email} onChange={handleChange} />
        <br />
        <input name="password" type="password" placeholder="비밀번호 (8자 이상)"
               value={form.password} onChange={handleChange} />
        <br />
        <input name="nickname" placeholder="닉네임"
               value={form.nickname} onChange={handleChange} />
        <br />
        <button type="submit">가입</button>
      </form>
      <p>{message}</p>
    </div>
  )
}

export default App // 타파일에서 src/app.jsx 로 부터 export 하면 기본값으로 App컴포넌트를 내보내겠다는 의미.