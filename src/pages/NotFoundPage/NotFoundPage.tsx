import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Страница не найдена</h1>
      <Link to="/products" className={styles.linkButton}>
        Перейти к продуктам
      </Link>
    </section>
  )
}
