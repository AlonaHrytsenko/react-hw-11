import { Link } from 'react-router-dom'
import styles from './Posts.module.css'
const posts = [
  { id: 1, title: 'Первая статья' },
  { id: 2, title: 'Вторая статья' },
  { id: 3, title: 'Третья статья' },
]
const Posts = () => {
  return (
    <div>
      <h1 className={styles.header}>Список статей</h1>
      <ul className={styles.list}>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Posts
