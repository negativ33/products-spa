import type { TProduct } from "./types"

type ApiProduct = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

const URL =
  import.meta.env.VITE_PRODUCT_API_URL ?? 'https://fakestoreapi.com';

const checkResponse = <T>(res: Response): Promise<T> =>
  res.ok ? res.json() : res.json().then((err) => Promise.reject(err));


export const getProductsApi = (): Promise<TProduct[]> =>
    fetch(`${URL}/products`)
       .then((res) => checkResponse<ApiProduct[]>(res))
       .then((data) =>
          data.map((item) => ({
             id: `api-${item.id}`,
             title: item.title,
             description: item.description,
             image: item.image,
             category: item.category,
             price: item.price,
             isFavorite: false,
             source: "api",
          }))
    )
