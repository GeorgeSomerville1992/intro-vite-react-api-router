import Car from './Car';
import { useCarOfTheDay } from './useCarOfTheDay';

const intl = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const CarOfTheDay = () => {
  const carOfTheDay = useCarOfTheDay();

  if (!carOfTheDay) {
    return <div>Loading...</div>;
  }

  return (
    <div className="pizza-of-the-day">
      <h2>Car of the Day</h2>

      <div className="pizza-of-the-day-info">
        <h3>{carOfTheDay.name}</h3>
        <p>{carOfTheDay.description}</p>
        <p className="pizza-of-the-day-price">
          <strong>Price:</strong> {intl.format(carOfTheDay.sizes.S)}
        </p>
      </div>
      <img
        className="pizza-of-the-day-image"
        src={carOfTheDay.image}
        about={carOfTheDay.name}
      ></img>
    </div>
  )
}

export default CarOfTheDay;