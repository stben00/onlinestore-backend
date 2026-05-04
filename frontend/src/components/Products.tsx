import { useCart } from '../contexts/CartContext'
import './styles.css'
import PlaceholderImage from '../assets/placeholder.png'

interface ProductImage {
    url: string
}

interface Product {
    id: number
    title: string
    description: string
    price: number
    images: ProductImage[]
}

interface Props {
    products: Product[]
}

export default function Products({ products }: Props) {
    const { cart, increment, decrement } = useCart()

    const getQuantity = (productId: number) => {
        const item = cart.find((i) => i.id === productId)
        return item ? item.quantity : 0
    }

    return (
        <div className='products'>
            {products.map((p) => (
                <div key={p.id} className='product-block'>
                    <div className='product-text'>
                        <div>
                            <p className='p-title mt-2 font-semibold'>{p.title}</p>
                            <p className='p-description text-gray-500 text-sm line-clamp-2'>{p.description}</p>
                        </div>
                        <div className='p-price-block'>
                            <span className='p-price mt-auto text-lg font-bold text-blue-600'>{p.price} ₸</span>
                            {getQuantity(p.id) > 0 ? (
                                <div className='p-plus-minus'>
                                    <button className='p-plus-minus-button' onClick={() => decrement(p.id)}>
                                        -
                                    </button>
                                    <span className='p-quantity'>{getQuantity(p.id)}</span>
                                    <button className='p-plus-minus-button' onClick={() => increment(p)}>
                                        +
                                    </button>
                                </div>
                            ) : (
                                <button className='p-plus-minus-button' onClick={() => increment(p)}>
                                    +
                                </button>
                            )}
                        </div>
                    </div>
                    <div
                        className='product-image'
                        style={{
                            backgroundImage: `url(${p.images[0]?.url || PlaceholderImage})`,
                            backgroundRepeat: 'no-repeat',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    />
                </div>
            ))}
        </div>
    )
}
