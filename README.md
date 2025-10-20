# React Food Order App

A modern React application for ordering food with cart management and checkout functionality.

## Features

- Browse meals fetched from backend API
- Add/remove items to/from cart with quantity management
- Cart persistence using localStorage
- Checkout form with React 19's useActionState hook
- Loading and error states handling
- BEM CSS methodology for styling

## Project Structure

```
src/
├── components/
│   ├── UI/
│   │   ├── Button.jsx          # Reusable button component
│   │   └── Modal.jsx            # Modal wrapper using dialog element
│   ├── Cart.jsx                 # Cart modal with item management
│   ├── Checkout.jsx             # Checkout form with useActionState
│   ├── Header.jsx               # Header with logo and cart button
│   ├── MealItem.jsx             # Individual meal card
│   └── Meals.jsx                # Meals list with loading/error states
├── store/
│   └── CartContext.jsx          # Cart state management with localStorage
├── utils/
│   ├── formatting.js            # Currency formatter
│   └── http.js                  # API calls (fetchMeals, submitOrder)
├── App.jsx                      # Main app component
├── index.css                    # BEM-based styles
└── main.jsx                     # App entry point
```

## Components Overview

### Header
- Displays app logo and title
- Shows cart button with item counter
- BEM class: `.header`, `.header__title`

### MealItem (Product Card)
- Displays meal image, title, price, description
- "Add to Cart" button
- BEM classes: `.meal-item`, `.meal-item__title`, `.meal-item__price`, `.meal-item__description`, `.meal-item__actions`

### Cart Modal
- Lists cart items with quantity controls (+/- buttons)
- Shows total price
- "Close" and "Go to Checkout" buttons
- Empty cart message when no items
- BEM classes: `.cart`, `.cart-item`, `.cart-item__actions`, `.cart-total`

### Checkout Modal
- Form with fields: Full Name, E-mail, Street, Postal Code, City
- Uses React 19's `useActionState` for form handling
- Shows success message after submission
- Displays error messages on failure
- BEM classes: `.control`, `.control-row`, `.modal-actions`

## State Management

- **CartContext**: Manages cart state with reducer pattern
- **localStorage**: Persists cart data across sessions
- **Actions**: `addItem`, `removeItem`, `clearCart`

## API Integration

### Backend Endpoints
- `GET /meals` - Fetch available meals
- `POST /orders` - Submit order with cart items and customer data

### Expected Order Format
```json
{
  "order": {
    "items": [
      { "id": "m1", "name": "Mac & Cheese", "price": "8.99", "quantity": 2 }
    ],
    "customer": {
      "name": "John Doe",
      "email": "john@example.com",
      "street": "123 Main St",
      "postal-code": "12345",
      "city": "New York"
    }
  }
}
```

## Running the Application

1. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

2. Start the backend server:
```bash
cd backend
npm install
node app.js
```

3. Start the React dev server:
```bash
npm install
npm run dev
```

4. Open http://localhost:5173 in your browser

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: `http://localhost:3000`)

## BEM CSS Methodology

All components use BEM (Block Element Modifier) naming convention:
- **Block**: `.header`, `.meal-item`, `.cart`, `.button`
- **Element**: `.header__title`, `.meal-item__price`, `.cart-item__actions`
- **Modifier**: `.button--text`

Legacy class names are maintained for backward compatibility.

## Technologies Used

- React 19 (with useActionState hook)
- Context API for state management
- localStorage for cart persistence
- Native dialog element for modals
- BEM CSS methodology
- Vite for development and building
