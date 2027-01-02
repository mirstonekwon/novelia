import { useState } from 'react'
import { registerAuthor } from '../api/authorApi'

function AuthorRegisterPage({ onRegistered }) { // setAuthor 함수를 인자로 전달받고 작가 등록 완료 후 호출하여 재 렌더링 발생시킴
  const [penName, setPenName] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      onRegistered(await registerAuthor({ penName })) // 응답이 {id : 1, penName: "..." } 꼴이므로 setAuthor() 의 author 인자로 사용 가능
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