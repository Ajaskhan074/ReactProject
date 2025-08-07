// components/product/ProductCard.jsx
import { useState } from 'react'
import './ProductCard.css'
const ProductCard = ({ product, onAddToCart }) => {
    const [isLoading, setIsLoading] = useState(false)
    const handleAddToCart = async () => {
        setIsLoading(true)
        await onAddToCart(product)
        setIsLoading(false)
    }

    return (
        <div className="product-card">
            <img
                src={product.image}
                alt={product.title}
                className="product-image"
            />
            <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-price">${product.price}</p>
                <button onClick={handleAddToCart} disabled={isLoading} className="add-to-cart-btn">
                    {isLoading ? 'Adding...' : 'Add to Cart'}
                </button>
            </div>
        </div>
    )
}
export default ProductCard