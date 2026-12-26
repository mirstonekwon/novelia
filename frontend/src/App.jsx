import { Routes, Route, Link } from 'react-router-dom'
import SignUpPage from './pages/SignUpPage'
import LoginPage from './pages/LoginPage'
import MyPage from './pages/MyPage'

function App() {
  return (
    <div style={{ maxWidth: 320, margin: '40px auto' }}>
      <nav>
        <Link to="/signup">회원가입</Link> | <Link to="/login">로그인</Link> | <Link to="/me">내 정보</Link>
      </nav>

      <Routes>
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/me" element={<MyPage />} />
      </Routes>
    </div>
  )
}

export default App