import { useEffect, useState } from 'react'
import Categories from './components/Categories'
import Products from './components/Products'
import Header from './components/Header'
import axios from './api/axios'
import './App.css'
import { CartProvider } from './contexts/CartContext'
import Cart from './components/Cart'

interface Category {
    id: number
    title: string
    image: string
    created_at: string
}

interface ProductImage {
    url: string
}

interface Product {
    id: number
    title: string
    description: string
    price: number
    images: ProductImage[]
    created_at: string
}

function App() {
    const [categories, setCategories] = useState<Category[]>([])
    const [products, setProducts] = useState<Product[]>([])

    useEffect(() => {
        axios.get('/api/public/v1/products/categories/').then((res) =>
            setCategories([
                {
                    id: 0,
                    title: 'Все'
                },
                ...res.data
            ])
        )
        const params = new URLSearchParams(window.location.search)
        if (params.has('c_id') && params.get('c_id') === '0') {
            axios.get(`/api/public/v1/products/`).then((res) => setProducts(res.data))
        } else if (params.has('c_id')) {
            axios.get(`/api/public/v1/products/?category=${params.get('c_id')}`).then((res) => setProducts(res.data))
        } else {
            axios.get(`/api/public/v1/products/?is_popular=1`).then((res) => setProducts(res.data))
        }
    }, [])

    return (
        <div className='main'>
            <div className='container flex flex-col min-h-screen'>
                <CartProvider>
                    <Header />
                    <Categories categories={categories} />
                    <Products products={products} />
                    <Cart />
                </CartProvider>
            </div>
        </div>
    )
}

export default App
