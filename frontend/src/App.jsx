import { Routes, Route, Link } from 'react-router-dom'
import SignUpPage from './page/SignUpPage'
import LoginPage from './page/LoginPage'
import MyPage from './page/MyPage'
import AuthorPage from './page/AuthorPage'

function App() { //main.jsx에서 사용하는 App 컴포넌트 정의
  return (
    <div style={{ maxWidth: 400, margin: '40px auto' }}>
      <nav> {/* 메뉴 정의하는 태그 */}
        <Link to="/signup">회원가입</Link> | <Link to="/login">로그인</Link> | <Link to="/me">내 정보</Link> | <Link to="/author">작가 페이지</Link>
      </nav> {/* Link : 페이지 새로고침 하는 대신 URL만 변경하는 태그 */}

      <Routes> {/* URL에 따라 보여줄 페이지 매칭 */}
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/me" element={<MyPage />} />
        <Route path="/author" element={<AuthorPage />} />
      </Routes>
    </div>
  )
}

export default App