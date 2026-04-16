import React from "react";
import { useLoaderData } from "react-router";

const Cart = () => {
  const { carts } = useLoaderData();
  console?.dir(carts);

  return (
    <div>
      {carts?.map(({ id, firstName, lastName }) => (
        <div key={id} className="flex flex-col items-center">
          <h2 className="text-4xl p-4">
            {firstName}
            {lastName} came to the shop
          </h2>
        </div>
      ))}
    </div>
  );
};

export default Cart;
