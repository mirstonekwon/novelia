import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMe } from '../api/userApi'

function MyPage() {
  const [userId, setUserId] = useState('')
  const navigate = useNavigate()

  // 화면이 처음 뜰 때 한 번 실행
  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (!token) {                       // 토큰이 없으면 로그인 화면으로
      navigate('/login')
      return
    }

    getMe()
      .then((data) => setUserId(data))
      .catch(() => {                    // 토큰이 만료됐거나 잘못된 경우
        localStorage.removeItem('accessToken')
        navigate('/login')
      })
  }, [navigate])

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