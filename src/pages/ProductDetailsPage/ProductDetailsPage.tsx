import { Link, useParams } from 'react-router-dom'
import { useAppSelector } from '../../store/hooks'
import styles from './ProductDetailsPage.module.css'

export function ProductDetailsPage() {
    const { id } = useParams()

    const { items, isLoading } = useAppSelector((state) => state.products)
    const product = items.find((item) => item.id === id)

    if (!id) {
    return (
      <section className={styles.page}>
        <h1 className={styles.title}>Товар не найден</h1>
        <Link className={styles.backLink} to="/products" >
          Обратно к списку
        </Link>
      </section>
    )
    }

    if (!product && isLoading) {
    return (
      <section className={styles.page}>
        <p className={styles.info}>Продукт загружается...</p>
      </section>
    )
    }

    if (!product) {
    return (
      <section className={styles.page}>
        <h1 className={styles.title}>Товар не найден</h1>
        <Link className={styles.backLink} to="/products">
          Обратно к списку
        </Link>
      </section>
    )
    }

    return (
    <section className={styles.page}>
      <div className={styles.details}>
        <img
          className={styles.image}
          src={product.image}
          alt={product.title}
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src =
              'https://cormilec.ru/wp-content/uploads/2025/12/i.jpeg'
          }}
        />
        <div className={styles.content}>
          <h1 className={styles.title}>{product.title}</h1>
          <p className={styles.category}>Категория: {product.category}</p>
          <p className={styles.description}>{product.description}</p>
          <p className={styles.price}>{product.price.toFixed(2)} $</p>

          <div className={styles.actions}>
            <Link className={styles.backLink} to="/products" >
              Обратно к списку
            </Link>
          </div>
        </div>
      </div>
    </section>
    )

}
