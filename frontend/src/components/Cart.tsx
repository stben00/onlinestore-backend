import { useState } from 'react'
import { useCart } from '../contexts/CartContext'
import './styles.css'
import axios from '../api/axios'

export default function Cart() {
    const { cart, increment, decrement } = useCart()
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [submitted, setSubmitted] = useState(false)

    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!name || !phone) {
            alert('Пожалуйста, заполните ФИО и телефон')
            return
        }

        const order = {
            name,
            phone,
            products: cart,
            total_price: totalPrice
        }

        axios.post('/api/public/v1/products/orders/', order).then((res) => {
            if (res.status >= 200 && res.status < 300) {
                setSubmitted(true)
                localStorage.setItem('cart', JSON.stringify([]))
            }
        })
    }

    if (submitted)
        return (
            <div className='cart-page'>
                <h2>Спасибо за ваш заказ!</h2>
            </div>
        )

    return (
        <section id={'cart'} className='cart-page'>
            <h2>Ваша корзина</h2>
            {cart.length === 0 ? (
                <p>Корзина пуста</p>
            ) : (
                <div className='cart-form-container'>
                    <div className='cart-left'>
                        <div className='cart-items'>
                            {cart.map((item) => (
                                <div key={item.id} className='cart-item'>
                                    <div className='cart-item-info'>
                                        <div>
                                            <span className='cart-item-title'>{item.title}</span>
                                        </div>
                                        <div className='cart-item-quantity'>
                                            <button className={'p-plus-minus-button'} onClick={() => decrement(item.id)}>
                                                -
                                            </button>
                                            <span className={'p-quantity'}>{item.quantity}</span>
                                            <button className={'p-plus-minus-button'} onClick={() => increment(item)}>
                                                +
                                            </button>
                                        </div>
                                    </div>
                                    <div className='cart-item-total'>
                                        {item.price} x {item.quantity} = {(item.price * item.quantity).toFixed(2)} ₸
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className='cart-total'>
                            <strong>Итого: {totalPrice} ₸</strong>
                        </div>
                    </div>
                    <div className='cart-right'>
                        <form className='cart-form' onSubmit={handleSubmit}>
                            <h3>Оформление заявки</h3>
                            <label>
                                ФИО:
                                <input type='text' value={name} onChange={(e) => setName(e.target.value)} required />
                            </label>
                            <label>
                                Телефон:
                                <input type='tel' value={phone} onChange={(e) => setPhone(e.target.value)} required />
                            </label>
                            <button type='submit'>Оформить заказ</button>
                        </form>
                    </div>
                </div>
            )}
        </section>
    )
}
