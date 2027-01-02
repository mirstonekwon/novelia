const authHeader = () => ({ // {} 만 붙이면 객체가 아닌 함수 본문으로 인식되므로 ()로 추가로 감쌈
  Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
})

export async function getMyAuthor() {
  const res = await fetch('/api/authors/me', { headers: authHeader() })
  if (res.status === 404) return null          // 작가 아님
  if (!res.ok) {
    const error = new Error('작가 조회 실패')
    error.status = res.status
    throw error
  }
  return res.json()
}

export async function registerAuthor(form) {
  const res = await fetch('/api/authors', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeader() }, // Content-Type 은 '-' 때문에 따옴표 '' 필요
    body: JSON.stringify(form),
  })
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message)
  }
  return res.json()
}