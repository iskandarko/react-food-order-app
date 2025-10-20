import MealItem from './MealItem.jsx';
import { useHttp } from '../hooks/useHttp.js';
import styles from './Meals.module.css';

const API_URL = 'http://localhost:3000';

export default function Meals() {
  const { data: loadedMeals, isLoading, error } = useHttp(`${API_URL}/meals`);

  if (isLoading) {
    return <p className={styles.center}>Fetching meals...</p>;
  }

  if (error) {
    return (
      <div className="error">
        <h2>An error occurred!</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <ul className={styles.meals}>
      {loadedMeals && loadedMeals.map((meal) => (
        <MealItem key={meal.id} meal={meal} />
      ))}
    </ul>
  );
}
