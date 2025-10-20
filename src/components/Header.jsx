import { useContext } from 'react';
import { CartContext } from '../store/CartContext.jsx';
import Button from './UI/Button.jsx';
import styles from './Header.module.css';

export default function Header({ onShowCart }) {
  const cartCtx = useContext(CartContext);

  const totalCartItems = cartCtx.items.reduce((totalNumberOfItems, item) => {
    return totalNumberOfItems + item.quantity;
  }, 0);

  return (
    <header className={styles.header}>
      <div className={styles.header__title}>
        <img src="/logo.jpg" alt="ReactFood" />
        <h1>FastFeast</h1>
      </div>
      <nav>
        <Button textOnly onClick={onShowCart}>
          Cart ({totalCartItems})
        </Button>
      </nav>
    </header>
  );
}
