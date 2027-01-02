function AuthorHomePage({ author }) {
  return (
    <div>
      <h2>작가 페이지</h2>
      <p>필명: {author.penName}</p>
    </div>
  )
}

export default AuthorHomePage