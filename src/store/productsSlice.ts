import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { getProductsApi } from "../utils/productApi"
import type {TProduct} from '../utils/types'


type ProductsState = {
    items: TProduct[];
    isLoading: boolean;
    error: string | null;
}

export const initialState: ProductsState = {
    items: [],
    isLoading: false,
    error: null,
}

export const fetchProducts = createAsyncThunk(
    'products/fetch',
    async () => await getProductsApi(),
)

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        addProduct: (state, action: PayloadAction<TProduct>) => {
            state.items.unshift(action.payload)
        },
        removeProduct: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((item) => item.id !== action.payload)
        },
        toggleFavorite: (state, acttion: PayloadAction<string>) => {
            const item = state.items.find((product) => product.id === acttion.payload)
            if (item) {
                item.isFavorite = !item.isFavorite
            }
        },       
    },
    extraReducers: (builder) => {
        builder
          .addCase(fetchProducts.pending, (state) => {
            state.isLoading = true;
            state.error = null;
          })
          .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<TProduct[]>) => {
            state.isLoading = false;
            state.items = action.payload;
          })
          .addCase(fetchProducts.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message || 'Ошибка загрузки продуктов'
          })
    }
})

export const { addProduct, removeProduct, toggleFavorite } = productsSlice.actions
export default productsSlice.reducer