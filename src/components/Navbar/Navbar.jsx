import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'
const Navbar = () => {
  return (
    <nav className={styles.navWrapper}>
      <NavLink to="/">Главная</NavLink>
      <NavLink to="/posts">Статьи</NavLink>
    </nav>
  )
}

export default Navbar
