import { NavLink } from 'react-router-dom'
import styles from './Header.module.css'

export const Header = () => {
  // ⭐ функция для классов NavLink — активный/обычный
  const navClass = ({ isActive }) => (isActive ? styles.active : styles.link)

  return (
    <header className={styles.header}>
      <div className={styles.logo}>📝 Мой блог</div>

      <nav className={styles.nav}>
        {/* end — чтобы "/" не подсвечивался на всех вложенных маршрутах */}
        <NavLink to="/" end className={navClass}>
          Главная
        </NavLink>
        <NavLink to="/posts/new" className={navClass}>
          Добавить пост
        </NavLink>
        <NavLink to="/about" className={navClass}>
          О нас
        </NavLink>
      </nav>
    </header>
  )
}