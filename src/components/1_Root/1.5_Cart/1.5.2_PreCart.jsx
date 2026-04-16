import { use } from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";

const userPromise = async () => {
  const r = await fetch("https://dummyjson.com/users");
  return r.json();
};
const xUser = userPromise();

const PreCart = () => {
  const { users } = use(xUser);

  const param = useParams();
  const cartData = useLoaderData();
  const nav = useNavigate();

  const { firstName, lastName, maidenName, address } = users[param.cartId - 1];
  const { address: streetAddress, state, city, postalCode, country } = address ?? {}; // `address: streetAddress` renames the `address` property to `streetAddress` for clarity. `address ?? {}` ensures that if `address` is null or undefined, an empty object is used as a fallback.
  
  /**
   * The `address: streetAddress` syntax renames the `address` property to `streetAddress` for better readability.
   * The `address ?? {}` ensures that if `address` is null or undefined, an empty object is used to prevent destructuring errors.
   */

  return (
    <div>
      <h2 className="p-5">
        Customer:{" "}
        <span className="font-bold">
          {firstName} {maidenName ? `${maidenName} ` : ""}
          {lastName}
        </span>
      </h2>
      <div className="w-full">
        <table className="border-4 border-teal-900 m-10">
          <thead>
            <tr className="bg-teal-700 border-teal-400">
              {/* {Object.keys(cartData.products[0]).map((key) => (
                <th className="p-4 border-b font-bold">{key}</th>
              ))} */}
              {/* <th className="py-4 px-8 border-b border-teal-400 font-bold"></th> */}
              <th className="p-4 border-b border-teal-400 font-bold">Item</th>
              <th className="p-4 border-b border-teal-400 font-bold">Price</th>
              <th className="p-4 border-b border-teal-400 font-bold">Qty</th>
              <th className="p-4 border-b border-teal-400 font-bold">Discount%</th>
              <th className="p-4 border-l border-b border-teal-400 font-bold">Total</th>
            </tr>
          </thead>
          <tbody>
            {cartData.products.map((product, index) => (
              <tr key={index}>
                <td className="flex items-center gap-5 px-8 py-4">
                  <img src={product.thumbnail} alt="" className="w-10 h-10" /> <span>{product.title}</span>
                </td>
                <td className="text-right px-8 py-4">${product.price}</td>
                <td className="px-8 py-4">{product.quantity}</td>
                <td className="px-8 py-4">{product.discountPercentage}</td>
                <td className="text-right p-4 border-l border-teal-400 font-semibold">
                  ${((product.price * product.quantity * (100 - product.discountPercentage)) / 100).toFixed(2)}
                </td>
              </tr>
            ))}
            <tr>
              <td colSpan={6} className="p-4 font-semibold text-right border border-teal-400">
                $
                {cartData.products
                  .reduce((sum, { price, quantity, discountPercentage }) => {
                    return sum + (price * quantity * (100 - discountPercentage)) / 100;
                  }, 0)
                  .toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>
        <div className="flex flex-col gap-4 p-8">
          <p>
            This order is to send to {firstName} {maidenName ? `${maidenName} ` : ""}
            {lastName}
          </p>
          <p>
            Address: {streetAddress}, {city}, {state}, {country}-{postalCode}
          </p>
        </div>
        <button className="btn btn-soft btn-accent" onClick={() => nav(-1)}>
          Back
        </button>
      </div>
    </div>
  );
};

export default PreCart;
