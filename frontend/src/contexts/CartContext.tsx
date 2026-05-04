import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

interface CartItem {
    id: number
    title: string
    price: number
    quantity: number
}

interface CartContextType {
    cart: CartItem[]
    increment: (product: Omit<CartItem, 'quantity'>) => void
    decrement: (id: number) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([])

    useEffect(() => {
        const savedCart = localStorage.getItem('cart')
        if (savedCart) setCart(JSON.parse(savedCart))
    }, [])

    useEffect(() => {
        setTimeout(() => {
            localStorage.setItem('cart', JSON.stringify(cart))
        })
    }, [cart])

    const increment = (product: Omit<CartItem, 'quantity'>) => {
        setCart((prev) => {
            const index = prev.findIndex((item) => item.id === product.id)
            if (index >= 0) {
                const updated = [...prev]
                updated[index] = { ...updated[index], quantity: updated[index].quantity + 1 }
                return updated
            } else {
                return [...prev, { ...product, quantity: 1 }]
            }
        })
    }

    const decrement = (id: number) => {
        setCart((prev) => {
            const index = prev.findIndex((item) => item.id === id)
            if (index < 0) return prev

            const updated = [...prev]
            if (updated[index].quantity > 1) {
                updated[index] = { ...updated[index], quantity: updated[index].quantity - 1 }
            } else {
                updated.splice(index, 1)
            }
            return updated
        })
    }

    return <CartContext.Provider value={{ cart, increment, decrement }}>{children}</CartContext.Provider>
}

export const useCart = () => {
    const context = useContext(CartContext)
    if (!context) throw new Error('useCart must be used within CartProvider')
    return context
}
