import { useContext } from 'react';
import { CartContext } from '../store/CartContext.jsx';
import { currencyFormatter } from '../utils/formatting.js';
import Modal from './UI/Modal.jsx';
import Button from './UI/Button.jsx';
import styles from './Cart.module.css';

export default function Cart({ open, onClose, onGoToCheckout }) {
  const cartCtx = useContext(CartContext);

  const cartTotal = cartCtx.items.reduce(
    (totalPrice, item) => totalPrice + item.quantity * item.price,
    0
  );

  return (
    <Modal className="cart" open={open} onClose={onClose}>
      <h2>Your Cart</h2>
      {cartCtx.items.length === 0 && <p>Your cart is empty.</p>}
      {cartCtx.items.length > 0 && (
        <>
          <ul>
            {cartCtx.items.map((item) => (
              <li key={item.id} className={styles['cart-item']}>
                <p>
                  {item.name} - {item.quantity} x {currencyFormatter.format(item.price)}
                </p>
                <div className={styles['cart-item__actions']}>
                  <button onClick={() => cartCtx.removeItem(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => cartCtx.addItem(item)}>+</button>
                </div>
              </li>
            ))}
          </ul>
          <p className={styles['cart-total']}>{currencyFormatter.format(cartTotal)}</p>
        </>
      )}
      <div className="modal-actions">
        <Button textOnly onClick={onClose}>
          Close
        </Button>
        {cartCtx.items.length > 0 && (
          <Button onClick={onGoToCheckout}>Go to Checkout</Button>
        )}
      </div>
    </Modal>
  );
}
