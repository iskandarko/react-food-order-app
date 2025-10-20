import { useContext, useActionState } from 'react';
import { CartContext } from '../store/CartContext.jsx';
import { currencyFormatter } from '../utils/formatting.js';
import { useHttp } from '../hooks/useHttp.js';
import Modal from './UI/Modal.jsx';
import Button from './UI/Button.jsx';
import styles from './Checkout.module.css';

const API_URL = 'http://localhost:3000';

export default function Checkout({ open, onClose }) {
  const cartCtx = useContext(CartContext);

  const { sendRequest: submitOrderRequest } = useHttp(`${API_URL}/orders`, 'POST');

  const cartTotal = cartCtx.items.reduce(
    (totalPrice, item) => totalPrice + item.quantity * item.price,
    0
  );

  async function checkoutAction(prevState, formData) {
    const customerData = {
      name: formData.get('name'),
      email: formData.get('email'),
      street: formData.get('street'),
      'postal-code': formData.get('postal-code'),
      city: formData.get('city'),
    };

    try {
      await submitOrderRequest({
        order: {
          items: cartCtx.items,
          customer: customerData,
        },
      });

      cartCtx.clearCart();

      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  const [formState, formAction, isPending] = useActionState(checkoutAction, {
    success: false,
    error: null,
  });

  function handleClose() {
    onClose();
  }

  if (formState.success) {
    return (
      <Modal open={open} onClose={handleClose}>
        <h2>Success!</h2>
        <p>Your order was submitted successfully.</p>
        <p>We will get back to you with more details via email within the next few minutes.</p>
        <div className="modal-actions">
          <Button onClick={handleClose}>Okay</Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal open={open} onClose={handleClose}>
      <form action={formAction}>
        <h2>Checkout</h2>
        <p>Total Amount: {currencyFormatter.format(cartTotal)}</p>

        <div className={styles.control}>
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" name="name" required />
        </div>

        <div className={styles.control}>
          <label htmlFor="email">E-Mail Address</label>
          <input type="email" id="email" name="email" required />
        </div>

        <div className={styles.control}>
          <label htmlFor="street">Street</label>
          <input type="text" id="street" name="street" required />
        </div>

        <div className={styles['control-row']}>
          <div className={styles.control}>
            <label htmlFor="postal-code">Postal Code</label>
            <input type="text" id="postal-code" name="postal-code" required />
          </div>

          <div className={styles.control}>
            <label htmlFor="city">City</label>
            <input type="text" id="city" name="city" required />
          </div>
        </div>

        {formState.error && (
          <div className="error">
            <h2>Failed to submit order</h2>
            <p>{formState.error}</p>
          </div>
        )}

        <div className="modal-actions">
          <Button type="button" textOnly onClick={handleClose}>
            Close
          </Button>
          <Button disabled={isPending}>
            {isPending ? 'Submitting...' : 'Submit Order'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
