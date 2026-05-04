import { useEffect, useState } from 'react'
import { FaShoppingCart } from 'react-icons/fa'

interface CartItem {
    id: number
    title: string
    price: number
    quantity: number
}

export default function Header() {
    const [cart, setCart] = useState<CartItem[]>([])

    useEffect(() => {
        const savedCart = localStorage.getItem('cart')
        if (savedCart) {
            setCart(JSON.parse(savedCart))
        }

        const interval = setInterval(() => {
            const updatedCart = localStorage.getItem('cart')
            if (updatedCart) {
                setCart(JSON.parse(updatedCart))
            } else {
                setCart([])
            }
        }, 200)

        return () => clearInterval(interval)
    }, [])

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

    return (
        <header className='header'>
            <div className='logo'>BATINA MARKET</div>
            <div className='header-right'>
                <a href='tel:+87760403772' className='phone'>
                    +8 776 040 3772
                </a>
                <div className='cart'>
                    <a href='#cart'>{FaShoppingCart({ className: 'icon' })}</a>
                    {totalCount > 0 && (
                        <span className='cart-count'>
                            {totalCount} / {totalPrice.toFixed(2)} ₸
                        </span>
                    )}
                </div>
            </div>
        </header>
    )
}
