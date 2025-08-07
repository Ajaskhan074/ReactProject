import CartIcon from './cart/CartIcon'

const Header = () => (
  <header className="header">
    <h1>TechStore</h1>
    <CartIcon onToggleCart={() => alert("Cart Clicked")}/>
  </header>
)

export default Header
