import { useNavigate } from "react-router-dom";
import type { TProduct } from "../../utils/types";
import { useAppDispatch } from "../../store/hooks"
import { removeProduct, toggleFavorite} from '../../store/productsSlice'
import { FaHeartCirclePlus } from "react-icons/fa6";
import { MdDeleteOutline } from "react-icons/md";
import styles from './ProductCard.module.css'

type ProductCardProps = {
    product: TProduct;
}

export function ProductCard({ product }: ProductCardProps) {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    return (
        <article
        className={styles.card}
        onClick={() => navigate(`/products/${product.id}`)}
        aria-label={`Открыть карточку ${product.title}`}>
            <img 
             className={styles.image}
             src={product.image}
             alt={product.title}
             loading="lazy"
             onError={(event) => {
                event.currentTarget.onerror = null
                event.currentTarget.src = 'https://cormilec.ru/wp-content/uploads/2025/12/i.jpeg'
             }}
            />

            <div className={styles.content}>
                <h3 className={styles.title}>{product.title}</h3>
                <p className={styles.description}>{product.description}</p>
                <p className={styles.meta}>
                    <span className={styles.category}>{product.category}</span>
                    <b className={styles.price}>{product.price}$</b>
                </p>
            </div>

            <div className={styles.actions}>
                <button 
                type="button"
                className={`${styles.iconButton} ${product.isFavorite ? styles.favoriteActive : ''}`}
                aria-label={`${product.isFavorite ? 'Убрать из избранного' : 'Добавить в избранное' }`}
                onClick={(event)=> {
                    event.stopPropagation()
                    dispatch(toggleFavorite(product.id))
                }}>
                  <FaHeartCirclePlus className={styles.icon} />
                </button>

                <button 
                type='button'
                className={`${styles.iconButton} ${styles.deleteButton}`}
                aria-label='Удалить'
                onClick={(event) => {
                    event.stopPropagation();
                    dispatch(removeProduct(product.id))
                }}>
                  <MdDeleteOutline className={styles.icon} />
                </button>
            </div>
        </article>
    )
}
