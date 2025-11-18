import { useReducer, useEffect } from "react";

// Step 1: Define action types as constants
const CART_ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  APPLY_COUPON: 'APPLY_COUPON',
  SET_SHIPPING: 'SET_SHIPPING'
};

// Step 2: Define the initial state of the cart
const initialCartState = {
  items: [],      // The cart starts empty
  coupon: null,   // No coupon applied yet
  shipping: 0,    // No shipping cost at the start
  tax: 0.08      // Fixed 8% tax rate
};

// Step 3: Create the reducer function
function cartReducer(state, action) {
  // We use a switch statement to handle different actions
  switch (action.type) {
    // ADD ITEM ACTION
    case CART_ACTIONS.ADD_ITEM: {
      // Find if the item already exists in the cart
      const existingItem = state.items.find(item => item.id === action.payload.id);

      // If the item exists, increase its quantity
      if (existingItem) {
        return {
          ...state, // Copy the existing state
          items: state.items.map(item =>
            item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 } // Update that specific item
            : item // Keep other items unchanged
          )
        };
      }

      // Otherwise, add the new item with quantity = 1
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };
    }

    // UPDATE QUANTITY ACTION
    case CART_ACTIONS.UPDATE_QUANTITY: {
      const { id, quantity } = action.payload;

      // If quantity is 0 or below, remove the item entirely
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(item => item.id !== id)
        };
      }

      // Otherwise, update only that item's quantity
      return {
        ...state,
        items: state.items.map(item =>
          item.id === id
            ? { ...item, quantity: quantity }
            : item
        )
      };
    }

    // REMOVE ITEM ACTION
    case CART_ACTIONS.REMOVE_ITEM:
      return {
        ...state,
        // Remove the item completely from the array
        items: state.items.filter(item => item.id !== action.payload)
      };

    // APPLY COUPON ACTION
    case CART_ACTIONS.APPLY_COUPON:
      return {
        ...state, coupon: action.payload
      };

    // SET SHIPPING ACTION
    case CART_ACTIONS.SET_SHIPPING:
      return {
        ...state, shipping: action.payload
      };

    // CLEAR CART ACTION
    case CART_ACTIONS.CLEAR_CART:
      return {
        ...state, items: [], coupon: null
      };

    // DEFAULT CASE
    // Always return the current state if the action type is unknown
    default:
      return state;
  }
} // <--- CORRECT CLOSING BRACE FOR THE cartReducer FUNCTION

// Step 4: Create the ShoppingCart component
function ShoppingCart() {

  // useReducer hook is used to manage complex state logic
  const [cartState, dispatch] = useReducer(cartReducer, initialCartState);

  // Step 5: Calculate the subtotal, discount, tax, and total dynamically
  const subtotal = cartState.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  // Assuming coupon has a 'discount' property (e.g., 0.1 for 10%)
  const discount = cartState.coupon ? subtotal * cartState.coupon.discount : 0;
  const tax = (subtotal - discount) * cartState.tax;
  const total = subtotal - discount + tax + cartState.shipping;

  // Step 6: Action dispatchers (helper functions)
  // These functions make it easier to trigger reducer actions

  // Add a product to cart
  const addToCart = (product) => {
    dispatch({ type: CART_ACTIONS.ADD_ITEM, payload: product });
  };

  // Update an existing product's quantity
  const updateQuantity = (id, quantity) => {
    dispatch({ type: CART_ACTIONS.UPDATE_QUANTITY, payload: { id, quantity } });
  };
  
  const removeItem = (id) => {
    dispatch({ type: CART_ACTIONS.REMOVE_ITEM, payload: id });
  };

// Step 7: Example products (pretend this came from an API)
const products = [
  { id: 1, name: 'Laptop', price: 999 },
  { id: 2, name: 'Phone', price: 699 },
  { id: 3, name: 'Headphones', price: 199 }
];

// Step 8: Return the JSX layout
return (
  <div className="shopping-cart">
    {/* Product Section */}
    <div className="products">
      <h2>Products</h2>
      {products.map((product) => (
        <div key={product.id} className="product">
          <span>{product.name} - RM {product.price}</span>
          {/* Add to cart button calls addToCart() */}
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}
    </div>

    {/* Cart Section */}
    <div className="cart">
      <h2>Cart ({cartState.items.length})</h2>
      {/* Show all items currently in the cart */}
      {cartState.items.map((item) => (
        <div key={item.id} className="cart-item">
          <span>{item.name}</span>
          
          {/* Input box to change quantity directly */}
          <input
            type="number"
            value={item.quantity}
            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
            min="0"
          />
          
          {/* Display total price for each item */}
          <span>RM {(item.price * item.quantity).toFixed(2)}</span>

          {/* Remove item button */}
          <button onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>

    {/* Cart Summary Section */}
    <div className="cart-summary">
      <h3>Order Summary</h3>
      <div>SubTotal: RM {subtotal.toFixed(2)}</div>
    
      <div>Tax ({cartState.tax * 100}%): RM {tax.toFixed(2)}</div>
      <div>Shipping: RM {cartState.shipping.toFixed(2)}</div>
      <hr/>
      <div><strong>Total: RM {total.toFixed(2)}</strong></div>
    </div>
  </div>
);
}

// Step 9: Export component so it can be used elsewhere
export default ShoppingCart;