import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

function NotFoundPage() {
  return (
    <div className={styles.wrap}>
      <div className={styles.code}>404</div>
      <p className={styles.text}>Страница не найдена</p>
      <Link to="/" className={styles.link}>
        ← На главную
      </Link>
    </div>
  )
}

export default NotFoundPage