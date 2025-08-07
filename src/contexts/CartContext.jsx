// --- File: contexts/CartContext.jsx ---
import { createContext, useContext, useReducer } from 'react'

const CartContext = createContext()

const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existing = state.items.find(item => item.id === action.payload.id)
            if (existing) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
                    )
                }
            }
            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: 1 }]
            }
        }
        case 'REMOVE_ITEM':
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload)
            }
        case 'UPDATE_QUANTITY':
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
                )
            }
        default:
            return state
    }
}

export const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, { items: [] })

    const addToCart = product => dispatch({ type: 'ADD_ITEM', payload: product })
    const removeFromCart = id => dispatch({ type: 'REMOVE_ITEM', payload: id })
    const updateQuantity = (id, quantity) => {
        if (quantity <= 0) removeFromCart(id)
        else dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } })
    }
    const getTotalItems = () => state.items.reduce((sum, item) => sum + item.quantity, 0)
    const getTotalPrice = () => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)

    return (
        <CartContext.Provider value={{ items: state.items, addToCart, removeFromCart, updateQuantity, getTotalItems, getTotalPrice }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    const context = useContext(CartContext)
    if (!context) throw new Error('useCart must be used within CartProvider')
    return context
}
export default CartContext
// --- End of file: contexts/CartContext.jsx ---