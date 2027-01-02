// 회원가입
export async function signUp(form) {
  const res = await fetch('/api/users/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  })
  if (!res.ok) {
    const error = await res.json() // 응답의 body까지 전송되기 전까지 throw 예외 실행 대기
    throw new Error(error.message)
  }
  return res.json()
}

// 로그인: 성공하면 { accessToken: "..." } 를 받음
export async function login(form) {
  const res = await fetch('/api/users/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  })
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message)
  }
    return res.json()
}

// 내 정보: 저장해 둔 토큰을 헤더에 붙여서 요청
export async function getMe() {
  const token = localStorage.getItem('accessToken')
  const res = await fetch('/api/users/me', {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) {
    const error = new Error('인증 실패')
    error.status = res.status
    throw error
  }
  return res.text()
}