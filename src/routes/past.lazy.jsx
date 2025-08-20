import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { createLazyFileRoute } from '@tanstack/react-router'
import getPastOrders from "../api/getPastOrders";
import getPastOrder from '../api/getPastOrder';
import Modal from "../Modal";
import {priceConverter} from "../useCurrency";
import ErrorBoundary from "../ErrorBoundary";

export const Route = createLazyFileRoute("/past")({
  component: ErrorBoundaryWrappedPastOrderRoutes,
});

function ErrorBoundaryWrappedPastOrderRoutes(props) {
  // can catchthing which are being rendered INSIDE IT

  // what about props
  // spread operter for props 
  // but don't do this to often according to brian
  // we cant read this...

  return (
    <ErrorBoundary>
      <PastOrdersRoute {...props}/>
    </ErrorBoundary>
  );
}

function PastOrdersRoute() {
  // page state initial set to 1
  // throw new Error("This is a test error in PastOrdersRoute");

  const [page, setPage] = useState(1);
  const [focusedOrder, setFocusedOrder] = useState(null);

  const { isLoading, data } = useQuery({
    queryKey: ["past-orders", page],
    queryFn: () => getPastOrders(page),
    staleTime: 30000,
  });
  // 3 seconds stale time...
  // we want to be up to date quite often
  // but not to ofthen that were hammering the api
  // caching can be a nightmare however 

  // useful for only requesting something if another exists.
  const { isLoading: isFocusedOrderLoading, data: focusedOrderData } = useQuery({
    queryKey: ["past-order", focusedOrder],
    queryFn: () => getPastOrder(focusedOrder),
    enabled: !!focusedOrder, // only run this query if focusedOrder is not null
    staleTime: 24 * 60 * 60 * 1000,
  })

  if (isLoading) {
    return (
      <div className="past-orders">
        <h2>LOADING …</h2>
      </div>
    );
  }

  return (
    <div className="past-orders">
      <table>
        <thead>
          <tr>
            <td>ID</td>
            <td>Date</td>
            <td>Time</td>
          </tr>
        </thead>
        <tbody>
          {data.map((order) => (
            <tr key={order.order_id}>
              <td>
                <button onClick={() => setFocusedOrder(order.order_id)}>
                  {order.order_id}
                </button>
              </td>
              <td>{order.date}</td>
              <td>{order.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pages">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <div>{page}</div>
        <button disabled={data.length < 10} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
      {
        focusedOrder ? (
          <Modal>
            <h2>Order #{focusedOrder}</h2>
            {!isFocusedOrderLoading ? (
              <table>
                              <thead>
                <tr>
                  <td>Image</td>
                  <td>Name</td>
                  <td>Size</td>
                  <td>Quantity</td>
                  <td>Price</td>
                  <td>Total</td>
                </tr>
              </thead>
              <tbody>
                {focusedOrderData.orderItems.map((pizza) => (
                  <tr key={`${pizza.pizzaTypeId}_${pizza.size}`}>
                    <td>
                      <img src={pizza.image} alt={pizza.name} />
                    </td>
                    <td>{pizza.name}</td>
                    <td>{pizza.size}</td>
                    <td>{pizza.quantity}</td>
                    <td>{priceConverter(pizza.price)}</td>
                    <td>{priceConverter(pizza.total)}</td>
                  </tr>
                ))}
              </tbody>
              </table>
            ) : <p>Loading order details...</p>}
            <button onClick={() => setFocusedOrder(null)}>Close</button>
          </Modal>
        ) : null
      }
    </div>
  );
}

