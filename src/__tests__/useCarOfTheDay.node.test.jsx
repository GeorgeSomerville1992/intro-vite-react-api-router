import { expect, test, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useCarOfTheDay } from "../useCarOfTheDay";
import createFetchMock from "vitest-fetch-mock";

const fetchMocker = createFetchMock(vi);
fetchMocker.enableMocks();

const testCar = {
  
  make: "Toyota",
  model: "Corolla",
  year: 2022,
  category: "Sedan",
  description: "A reliable and fuel-efficient car.",
}

// you cant render a hook outside a component 

// function getCarOfTheDay() {
//   let car

//   function TestComponent() {
//     car = useCarOfTheDay();
//     return null;
//   }

//   render(<TestComponent />);

//   return car 
// }

test("gives null when first called", async() => {
  fetchMocker.mockResponseOnce(JSON.stringify(testCar));
  // creates a fake component which the hook is called..
  const { result } = renderHook(() => useCarOfTheDay());
  expect(result.current).toBeNull();
});
// faking a component to redner it once just for the hook 
// react render hook works so well.. 

test('to call the API and give back the car', async () => {
  fetchMocker.mockResponseOnce(JSON.stringify(testCar));
  const { result, waitForNextUpdate } = renderHook(() => useCarOfTheDay());
  await waitFor(() => {
    expect(result.current).toEqual(testCar);
  });

  expect(fetchMocker).toBeCalledWith('/api/pizza-of-the-day');
});