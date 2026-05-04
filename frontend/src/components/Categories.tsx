import './styles.css'
import React from 'react'

interface Category {
    id: number
    title: string
    image: string
}

interface Props {
    categories: Category[]
}

export default function Categories({ categories }: Props) {
    const params = new URLSearchParams(window.location.search)

    return (
        <div className='categories' style={{ display: 'flex', overflowX: 'scroll' }}>
            {categories.map((cat) => (
                <a
                    key={cat.id}
                    href={`?c_id=${cat.id}`}
                    target={'_parent'}
                    className={`category-button ${params.get('c_id') === cat.id.toString() && 'active'}`}
                >
                    {cat.title}
                </a>
            ))}
        </div>
    )
}
