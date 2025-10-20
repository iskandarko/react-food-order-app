const API_URL = 'http://localhost:3000';

export async function fetchMeals() {
  const response = await fetch(`${API_URL}/meals`);

  if (!response.ok) {
    throw new Error(response.message || 'Failed to fetch meals');
  }

  const meals = await response.json();
  return meals;
}

export async function submitOrder(orderData) {
  const response = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ order: orderData }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to submit order');
  }

  const resData = await response.json();
  return resData;
}
