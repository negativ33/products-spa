import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Link } from 'react-router-dom'
import type { TProductBase } from '../../utils/types'
import { validateProductForm, type ProductFormValues, type ProductFormErrors } from '../../utils/productValidation'
import styles from './ProductForm.module.css'

interface ProductFormProps {
    
    initialValues: ProductFormValues;
    onSubmit: (FormData: TProductBase) => void
}

export function ProductForm({initialValues, onSubmit}: ProductFormProps) {
    const [values, setValues] = useState<ProductFormValues>(initialValues)
    const [errors, setErrors] = useState<ProductFormErrors>({})

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        const formErrors = validateProductForm(values)
        setErrors(formErrors)

        if (Object.keys(formErrors).length > 0) {
            return
        }

        onSubmit({
            title: values.title.trim(),
            description: values.description.trim(),
            image: values.image.trim(),
            category: values.category.trim(),
            price: Number(values.price),
        })

    }

        return (
            <form className={styles.form} onSubmit={handleSubmit}>
                <label className={styles.field}>
                    <span>Название</span>
                    <input                     
                     type='text'
                     className={styles.input}
                     value={values.title}
                     onChange={(event) => setValues((prev) => ({...prev, title: event.target.value}))}
                     placeholder='iPhone 17'
                     required/>
                    {errors.title ? <small className={styles.error}>{errors.title}</small> : null}
                </label>

                <label className={styles.field}>
                    <span>
                        Описание
                    </span>
                    <input
                     type='text'
                     className={styles.input}
                     value={values.description}
                     onChange={(event) => setValues((prev) => ({...prev, description: event.target.value}))}
                     placeholder='Описание товара'
                     required/>
                    {errors.description ? <small className={styles.error}>{errors.description}</small> : null}
                </label>

                <label className={styles.field}>
                    <span>URL картинки</span>
                    <input
                     type='url'
                     className={styles.input}
                     value={values.image}
                     onChange={(event) => setValues((prev) => ({...prev, image: event.target.value}))}
                     placeholder='https://cormilec.ru/wp-content/uploads/2025/12/i.jpeg'
                     required/>
                    {errors.image ? <small className={styles.error}>{errors.image}</small> : null}
                </label>

                <label className={styles.field}>
                    <span>Цена</span>
                    <input
                     type='number'
                     className={styles.input}
                     min={0}
                     step={1}
                     value={values.price}
                     onChange={(event) => setValues((prev) => ({...prev, price: event.target.value}))}
                     placeholder='10$'
                     required/>
                    {errors.price ? <small className={styles.error}>{errors.price}</small> : null}
                </label>  

                <label className={styles.field}>
                    <span>Категория</span>
                    <input
                     type='text'
                     className={styles.input}
                     value={values.category}
                     onChange={(event) => setValues((prev) => ({...prev, category: event.target.value}))}
                     placeholder='Смартфоны'
                     required/>
                    {errors.category ? <small className={styles.error}>{errors.category}</small> : null}
                </label>

                <div className={styles.actions}>
                    <button type='submit' className={styles.submitButton}>Сохранить
                    </button>

                    <Link to='/products' className={styles.cancelLink}>
                      Вернуться к списку товаров
                    </Link>
                </div>  
            </form>
        )
    


}
