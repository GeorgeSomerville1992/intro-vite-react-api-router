import { useState, useEffect, useDebugValue } from 'react';

// It's just a function===
export const useCarOfTheDay = () => {
  const [carOfTheDay, setCarOfTheDay] = useState(null);
  const [loading, setLoading] = useState(true);
  useDebugValue(carOfTheDay ? carOfTheDay.name : 'Loading...');

  useEffect(() => {
    async function fetchCarOfTheDay() {
      try {
        const response = await fetch('/api/pizza-of-the-day');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setCarOfTheDay(data);
      } catch (error) {
        console.error('Error fetching pizza of the day:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchCarOfTheDay();
  }, []);

  return carOfTheDay
}