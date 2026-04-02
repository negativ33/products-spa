import { useAppDispatch } from './store/hooks'
import { useEffect } from 'react'
import { fetchProducts } from './store/productsSlice'
import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { ProductsPage } from './pages/ProductsPage/ProductsPage'
import { ProductDetailsPage } from './pages/ProductDetailsPage/ProductDetailsPage'
import { CreateProductPage } from './pages/CreateProductPage/CreateProductPage'
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage'
import styles from './App.module.css'

export function App() {
  const dispatch = useAppDispatch()

  useEffect(() => {
   dispatch(fetchProducts())
  }, [dispatch])
    
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <NavLink className={styles.logo} to="/products">
          Список товаров
        </NavLink>
        <nav className={styles.nav}>
          <NavLink
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
            }
            to="/products"
          >
            Товары
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
            }
            to="/create-product"
          >
            Создать карточку товара
          </NavLink>
        </nav>
      </header>

      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/create-product" element={<CreateProductPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
