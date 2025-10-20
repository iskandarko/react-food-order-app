import { useState } from 'react';
import Header from './components/Header.jsx';
import Meals from './components/Meals.jsx';
import Cart from './components/Cart.jsx';
import Checkout from './components/Checkout.jsx';
import { CartContextProvider } from './store/CartContext.jsx';

function App() {
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  function handleShowCart() {
    setShowCart(true);
  }

  function handleHideCart() {
    setShowCart(false);
  }

  function handleGoToCheckout() {
    setShowCart(false);
    setShowCheckout(true);
  }

  function handleHideCheckout() {
    setShowCheckout(false);
  }

  return (
    <CartContextProvider>
      <Header onShowCart={handleShowCart} />
      <Meals />
      <Cart
        open={showCart}
        onClose={handleHideCart}
        onGoToCheckout={handleGoToCheckout}
      />
      <Checkout open={showCheckout} onClose={handleHideCheckout} />
    </CartContextProvider>
  );
}

export default App;
