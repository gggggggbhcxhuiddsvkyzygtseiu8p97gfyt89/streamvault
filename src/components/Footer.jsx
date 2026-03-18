import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>S</span>
        <span className={styles.logoText}>StreamVault</span>
      </div>
      <div className={styles.cols}>
        <div className={styles.col}>
          <h4>Browse</h4>
          <Link to="/">Home</Link>
          <Link to="/browse">Movies</Link>
          <Link to="/series">Series</Link>
          <Link to="/my-list">My List</Link>
        </div>
        <div className={styles.col}>
          <h4>Genres</h4>
          <Link to="/browse?genre=action">Action</Link>
          <Link to="/browse?genre=drama">Drama</Link>
          <Link to="/browse?genre=sci-fi">Sci-Fi</Link>
          <Link to="/browse?genre=horror">Horror</Link>
        </div>
        <div className={styles.col}>
          <h4>Account</h4>
          <Link to="/profile">Profile</Link>
          <Link to="/my-list">Watchlist</Link>
          <a href="#">Settings</a>
          <a href="#">Help</a>
        </div>
        <div className={styles.col}>
          <h4>Company</h4>
          <a href="#">About</a>
          <a href="#">Careers</a>
          <a href="#">Press</a>
          <a href="#">Contact</a>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} StreamVault. All rights reserved.</span>
        <div className={styles.legal}>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  )
}
