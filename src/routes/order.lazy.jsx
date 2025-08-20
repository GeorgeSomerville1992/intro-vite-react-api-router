import { useEffect, useState, useContext } from 'react'
import { createLazyFileRoute } from '@tanstack/react-router';
import Car from '../Car.jsx'
import Cart from '../Cart.jsx'
import { CartContext } from '../contexts.jsx';

export const Route = createLazyFileRoute("/order")({
  component: Order,
});

const intl = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export default function Order() {
  // const carType = "Tesla Model S";
  // const carSize = "M";
  const [carTypes, setCarTypes] = useState([]);
  const [carType, setCarType] = useState('Tesla Model S');
  const [carSize, setCarSize] = useState('M');
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useContext(CartContext);
  console.log('carTypes', carTypes);
  let price, selectedCar;

  async function checkout()  {
    setLoading(true);

    await fetch('/api/order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({cart}),
    });

    setCart([]);
    setLoading(false);
  }

  if(!loading) {
    selectedCar = carTypes.find((car) => carType === car.id);
    // price = selectedCar ? intl.format(selectedCar.price) : 'N/A';
    console.log('selectedCar', selectedCar);
    if(selectedCar) {
      price = intl.format(selectedCar.sizes[carSize]);
    }
  }

  console.log('selectedCar', selectedCar);
  // where do we call this side effect function??? 
  // when only want to do it once  - = useEffect!
  // we want 

  useEffect(() => {
    fetchCarTypes();

    // cleanup function
    return () => {}
  }, []); //

  async function fetchCarTypes() {

    // await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network delay
    
    try {
      const response = await fetch('/api/pizzas');
      const data = await response.json();
      setCarTypes(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching car types:', error);
      setLoading(false);
    }
  }
  console.log('selectedPizza', selectedCar);
  return (
    <div className="order-page">
      <h2>Create Order</h2>
      <form onSubmit={(e) => {
        console.log('form submitted');
        e.preventDefault();
        setCart([...cart, { pizza: selectedCar, size: carSize, price: price }]);
      }}>
        <div>
          <div>
            <label htmlFor="carType">Car Type:</label>
            <select
              onChange={(e) => setCarType(e.target.value)}
              name="carType"
              value={carType}
            >
              {carTypes.map((car) => (
                <option key={car.id} value={car.id}>
                  {car.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="carSize">Car Size:</label>
            <div>
              <span>
                <input
                  checked={carSize === 'S'}
                  type="radio"
                  name="car-size"
                  value="S"
                  id="car-s"
                  onChange={(e) => setCarSize(e.target.value)}
                />
                <label htmlFor="car-s">Small</label>
              </span>
              <span>
                <input
                  checked={carSize === 'M'}
                  type="radio"
                  name="car-size"
                  value="M"
                  id="car-m"
                  onChange={(e) => setCarSize(e.target.value)}
                />
                <label htmlFor="car-m">Medium</label>
              </span>
              <span>
                <input
                  checked={carSize === 'L'}
                  type="radio"
                  name="car-size"
                  value="L"
                  id="car-l"
                  onChange={(e) => setCarSize(e.target.value)}
                />
                <label htmlFor="car-l">Large</label>
              </span>
            </div>
          </div>
          <button type="submit">Add to Cart</button>
        </div>
        <div className="order-pizza">
          {selectedCar && (<Car
            name={selectedCar.name}
            description={selectedCar.description}
            image={selectedCar.image}
          />)}
          <p>{price}</p>
        </div>
      </form>
      {
        loading ? <h2>Loading...</h2> : <Cart checkout={checkout} cart={cart} />
      }
      {/* <Car
        name={carType}
        description={`A ${carSize} electric car.`}
        image="https://example.com/tesla-model-s.jpg"
      /> */}
    </div>
  )
}
