import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMe } from '../api/userApi'

function MyPage() {
  const [userId, setUserId] = useState('')
  const navigate = useNavigate()

  // userEffect : 화면이 처음 뜰 때 한 번 실행될 작업 등록
  useEffect(() => { 
    const token = localStorage.getItem('accessToken')
    if (!token) {                       // 토큰이 없으면 로그인 화면으로
      navigate('/login')
      return
    }

    getMe() // /api/user/test 로 요청 보내고 id 받아옴
      .then((data) => setUserId(data)) // 요청 성공 시 반환값을 userId 상태값으로 저장
      .catch((err) => {                    // 요청 실패 시
        if(err.status === 401 || err.status === 403) {
            localStorage.removeItem('accessToken') // 예외 종류 상관없이 토큰 삭제 중 --> 인증 오류일때만 토큰 삭제하도록 수정 필요
            navigate('/login')
        }
      })
  }, [navigate]) //useEffect(fn, []) 에서 배열 값 [navigate]이 바뀌면 fn 작업 재실행됨, 값이 바뀔 수 있는 외부 객체/함수는 배열 인자로 넣는것이 관례

  const handleLogout = () => {
    localStorage.removeItem('accessToken')   // 토큰 삭제 = 로그아웃
    navigate('/login')
  }

  return (
    <div>
      <h2>내 정보</h2>
      <p>로그인한 유저 id: {userId}</p>
      <button onClick={handleLogout}>로그아웃</button>
    </div>
  )
}

export default MyPage