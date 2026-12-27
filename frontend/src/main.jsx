import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode> {/* 개발 중 실수를 발견해주는 검사 모드 */}
    <BrowserRouter> {/* URL에 따라 페이지를 이동시키는 기능 제공하는 컴포넌트(Link, Routes, useNavigate 등 사용 가능하게 해줌) */}
      <App /> {/* 열자마자 바로 닫는 태그 <App></App> 이랑 동일 */}
    </BrowserRouter>
  </StrictMode>,
)