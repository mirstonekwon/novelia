import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMyAuthor } from '../api/authorApi'
import AuthorRegisterPage from './AuthorRegisterPage'
import AuthorHomePage from './AuthorHomePage'

function AuthorPage() {
  const [author, setAuthor] = useState(undefined)  // author는 객체로 사용 예정이기에 undefined가 어울림(''는 문자열, 변수이기에 안어울림)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    getMyAuthor()
      .then(setAuthor) // then(), catch() 는 함수를 인자로 받고 getMyAuthor() 의 반환값을 해당 함수의 인자로 전달한다.
      .catch((err) => {
        if (err.status === 401 || err.status === 403) navigate('/login')
        else setMessage(err.message)
      })
  }, [navigate])

  if (message) return <p>{message}</p> // message 값이 ''가 아니라면
  if (author === undefined) return <p>불러오는 중...</p> // getMyAuthor()는 async 함수라 아직 결과가 나오지 않았어도 다음 코드가 미리 실행되어 '불러오는 중...'이 렌더링 됨, 이후 setAuthor 호출로 재 렌더링 됨
  // 이처럼 검사 결과에 따라 다른 컴포넌트가 렌더링 되는 경우 navigate()가 아닌 조건부 렌더링 방식이 더 적합함.(1개 주소 '/author' 만 사용 -> 작가 검사 코드가 1개로 충분하기 때문)
  if (author === null) return <AuthorRegisterPage onRegistered={setAuthor} /> // 함수를 인자로 전달, 작가 등록 완료 후 setAuthor 호출하면 AuthorPage 컴포넌트 재 렌더링 됨
  return <AuthorHomePage author={author} /> // 객체를 인자로 전달
}

export default AuthorPage