// App.jsx
import { useState, useEffect } from 'react'
import ProductGrid from './components/product/ProductGrid'
import Header from './components/Header'
import './App.css'
function App() {
    return (
        <div className="app">
            <Header />
            <main className="main-content">
                <ProductGrid />
            </main>
        </div>
    )
}
export default App