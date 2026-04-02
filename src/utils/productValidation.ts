export interface ProductFormValues {
  title: string
  description: string
  image: string
  category: string
  price: string
}

export type ProductFormErrors = Partial<Record<keyof ProductFormValues, string>>

const IMAGE_URL_PATTERN = /^https?:\/\/.+/i;

export function validateProductForm(values: ProductFormValues): ProductFormErrors {
    const errors: ProductFormErrors = {}
    const parsedPrice = Number(values.price)

    if (values.title.trim().length < 3) {
        errors.title= "Минимум 3 символа"
    }

    if (values.description.trim().length < 10) {
        errors.description= "Минимум 10 символов"
    }

    if (!IMAGE_URL_PATTERN.test(values.image.trim())) {
        errors.image= "Ссылка на изображение невалидна"
    }

    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
        errors.price = "Цена должна быть больше 0"
    }

    if (values.category.trim().length < 5) {
        errors.category = "Категория должна быть минимум 5 символов"
    }

    return errors
}