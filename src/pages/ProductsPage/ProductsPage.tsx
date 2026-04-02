import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { useAppSelector } from '../../store/hooks'
import styles from './ProductsPage.module.css'

export function ProductsPage() {
    const { items, isLoading, error} = useAppSelector((state) => state.products)

    const [favoriteFilter, setFavoriteFilter] = useState<'all' | 'favorite'>('all')

    const filtered = useMemo(() => {
        return items.filter((item) => {
            const Favorite = favoriteFilter === 'favorite' ? item.isFavorite : true
            return Favorite
        })
    }, [items, favoriteFilter])

    return (
        <section className={styles.page}>
            <div className={styles.header}>
                <h1 className={styles.title}>Товары</h1>
                <p className={styles.count}>Количество карточек: {filtered.length}</p>
                <Link className={styles.createLink} to="/create-product">
                Создать карточку товара
                </Link>
            </div>

            <div className={styles.filters}>
                <span className={styles.filtersLabel}>Фильтры</span>
                <label className={styles.filterOption}>
                    <input
                     type='radio'
                     value="Все карточки" 
                     checked={favoriteFilter === 'all'}
                     onChange={() => setFavoriteFilter('all')}
                    />
                    Все карточки
                </label>
                <label className={styles.filterOption}>
                    <input 
                     type='radio'
                     value='Избранное'
                     checked={favoriteFilter === 'favorite'}
                     onChange={() => setFavoriteFilter('favorite')}
                     />
                     Избранное
                </label>
            </div>

            {isLoading ? <p className={styles.info}>Загрузка...</p> : null}
            {error ? <p className={styles.error}>{error}</p> : null}
            {!isLoading && !error && filtered.length === 0 ? (
              <p className={styles.info}>Карточек пока нет.</p>
            ) : null}

            <div className={styles.grid}>
                {filtered.map((product) => (
                    <ProductCard key={product.id} product={product}/>
                ))}
            </div>
        </section>

    )
}
