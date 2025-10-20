import { useContext } from 'react';
import { CartContext } from '../store/CartContext.jsx';
import { currencyFormatter } from '../utils/formatting.js';
import Button from './UI/Button.jsx';
import styles from './MealItem.module.css';

export default function MealItem({ meal }) {
  const cartCtx = useContext(CartContext);

  function handleAddMealToCart() {
    cartCtx.addItem(meal);
  }

  return (
    <li className={styles['meal-item']}>
      <article>
        <img src={`http://localhost:3000/${meal.image}`} alt={'Image of ' + meal.name} />
        <div>
          <h3 className={styles['meal-item__title']}>{meal.name}</h3>
          <p className={styles['meal-item__price']}>{currencyFormatter.format(meal.price)}</p>
          <p className={styles['meal-item__description']}>{meal.description}</p>
        </div>
        <div className={styles['meal-item__actions']}>
          <Button onClick={handleAddMealToCart}>Add to Cart</Button>
        </div>
      </article>
    </li>
  );
}
