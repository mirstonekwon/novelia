const authHeader = () => ({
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
    headers: { 'Content-Type': 'application/json', ...authHeader() },
    body: JSON.stringify(form),
  })
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message)
  }
  return res.json()
}