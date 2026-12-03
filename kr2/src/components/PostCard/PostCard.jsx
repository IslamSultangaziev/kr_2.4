import { Link } from 'react-router-dom'
import styles from './PostCard.module.css'

const GENRE_LABEL = {
  tech: '💻 Технологии',
  life: '🌿 Жизнь',
  other: '📦 Другое',
}

export const PostCard = ({ post }) => {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{post.title}</h3>

      <div className={styles.meta}>
        <span>👤 {post.author}</span>
        <span className={styles.genre}>
          {GENRE_LABEL[post.genre] || post.genre}
        </span>
      </div>

      <Link to={`/posts/${post.id}`} className={styles.readBtn}>
        📖 Читать
      </Link>
    </article>
  )
}