import { useState } from 'react' // react 라이브러리로 부터 useState 함수를 가져옴
                                 // useState : 상태를 선언하는 함수(2가지 : 상태 값, set 함수 를 반환)
import {useNavigate} from 'react-router-dom'
import { signUp } from '../api/userApi' // ../ 는 이전 폴더를 의미


function SignUpPage() {
  const [form, setForm] = useState({ email: '', password: '', nickname: '' }) //form 객체, setForm 함수를 useState를 사용해 선언함(setForm 실행 감지되면 자동으로 SignUpPage() 함수가 재실행되고 화면이 다시 그려짐)
  const [message, setMessage] = useState('') // useState로 변수 선언
  const navigate = useNavigate() // 페이지 이동시키는 함수 반환

  // 입력할 때마다 form 상태를 갱신
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value }) // ...form : form 객체를 펼쳐서 복사하는 스프레드 문법
  }                                                       // key : value 에서 key 는 [] 대괄호로 감싸지 않으면 "e.target.name" 문자열이 key가 되어버린다.

  const handleSubmit = async (e) => { //async : 비동기 함수 정의(함수 실행 완료하지 않아도 밖에서 다른 작업 가능)
    e.preventDefault() // <form> 태그의 기본 HTTP 요청 기능을 막고 fetch로 직접 요청 보냄(안막으면 submit 버튼 누르자마자 새로고침 일어나서 입력값 다 날아가고 fetch()도 동작 안할 가능성 있음)
    try {
      const data = await signUp(form) //await : fetch() 함수 완료될 때까지 이후 async 함수 코드 실행 대기함
      localStorage.setItem('accessToken', data.accessToken)
      setMessage(`가입 성공!`)
      navigate('/me')
    } catch (err) {
      setMessage(err.message) // 위에서 throw한 메시지가 여기로 옴
    }
  }
  
  return (
    <div>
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

export default SignUpPage // 타파일에서 src/app.jsx 로 부터 export 하면 기본값으로 App컴포넌트를 내보내겠다는 의미.