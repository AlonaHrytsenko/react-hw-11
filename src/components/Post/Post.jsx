import { useParams, useNavigate, useLocation } from 'react-router-dom'
import styles from './Post.module.css'
const posts = {
  1: { title: 'Первая статья', content: 'Содержимое первой статьи...' },
  2: { title: 'Вторая статья', content: 'Содержимое второй статьи...' },
  3: { title: 'Третья статья', content: 'Содержимое третьей статьи...' },
}

const Post = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const post = posts[id]

  if (!post) {
    return <h2>Статья не найдена</h2>
  }

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <div className={styles.location}>
        Текущий путь: <strong>{location.pathname}</strong>
      </div>
      <button className={styles.button} onClick={() => navigate('/posts')}>
        Назад
      </button>
    </div>
  )
}

export default Post
