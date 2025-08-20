const intl = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export default function Cart({ cart, checkout }) {
  let total = 0;
  console.log('wooot', cart)
  // can be done as a reduce but more readable this way
  for(let i = 0; i < cart.length; i++) {
    const current = cart[i];
    console.log('asdfas', current)
    total += current.pizza.sizes[current.size];
  }

  return (
    <div className="cart">
      <h2> Cart </h2>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            <span className="size">{item.size}</span>
            <span className="type">{item.name}</span>
            <span className="price">{item.price}</span>
          </li>
        ))}
      </ul>
      <p>Total: {total}</p>
      <button onClick={checkout}>Checkout</button>
    </div>
  );
}