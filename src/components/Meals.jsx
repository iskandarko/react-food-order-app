import { useState, useEffect } from 'react';
import MealItem from './MealItem.jsx';
import { fetchMeals } from '../utils/http.js';
import styles from './Meals.module.css';

export default function Meals() {
  const [loadedMeals, setLoadedMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState();

  useEffect(() => {
    async function loadMeals() {
      setIsLoading(true);

      try {
        const meals = await fetchMeals();
        setLoadedMeals(meals);
      } catch (error) {
        setError(error.message || 'Failed to fetch meals. Please try again later.');
      }

      setIsLoading(false);
    }

    loadMeals();
  }, []);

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
      {loadedMeals.map((meal) => (
        <MealItem key={meal.id} meal={meal} />
      ))}
    </ul>
  );
}
