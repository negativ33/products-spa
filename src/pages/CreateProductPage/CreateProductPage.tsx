import { useNavigate } from "react-router-dom";
import { ProductForm } from "../../components/ProductForm/ProductForm";
import { useAppDispatch } from "../../store/hooks";
import { addProduct } from "../../store/productsSlice";
import type { TProduct } from "../../utils/types";
import { nanoid } from "nanoid";
import styles from './CreateProductPage.module.css'

export function CreateProductPage() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate()
     
    return (
        <section className={styles.page}>
            <h1 className={styles.title}>
                Создать карточку товара.
            </h1>
            <ProductForm 
            initialValues={{
                title: '',
                description: '',
                image: '',
                category: '',
                price: '',
            }}
            onSubmit={(formData) =>{
                const product: TProduct = {
                    id: `user-${nanoid(10)}`,
                    ...formData,
                    isFavorite: false,
                    source: 'user',
                }
                dispatch(addProduct(product))
                navigate(`/products/${product.id}`)
            }}
            />
        </section>
    )
}
