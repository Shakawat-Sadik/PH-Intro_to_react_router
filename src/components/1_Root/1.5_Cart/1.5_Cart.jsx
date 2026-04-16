import { use } from "react";
import { useLoaderData } from "react-router";

const userPromise = async () => {
  const res = await fetch(`https://dummyjson.com/users`);
  return res.json();
};
const xUser = userPromise();

const Cart = () => {
  const { carts } = useLoaderData();
//   console?.dir(carts);

  //   let [count, setCount] = useState(0);

  const { users } = use(xUser);
//   console.dir(users);
//   users.find((user) => console.log(user));
  return (
    <div>
      {carts.map(({ userId, products }) => {
        // Find the specific user from the other array where the IDs match!
        const matchedUser = users.find((user) => user.id === userId);
        return (
          <div key={userId}>
            <h2>
              {matchedUser?.firstName} {matchedUser?.lastName} bought this cart!
            </h2>
            <div className="table-container mt-2 mb-4 pb-4 w-full flex flex-col items-center">
              <table className="table table-hover w-full max-w-4xl text-left border">
                <thead>
                  <tr className="bg-surface-50-900-token">
                    <th className="p-4 border-b font-bold">Product</th>
                    <th className="p-4 border-b font-bold">Price</th>
                    <th className="p-4 border-b font-bold">Quantity</th>
                    <th className="p-4 border-b font-bold">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(({ title, price, quantity },index) => (
                    <tr key={title+index} className="border-b">
                      <td className="p-4">{title}</td>
                      <td className="p-4">${price}</td>
                      <td className="p-4">{quantity}</td>
                      <td className="p-4 font-semibold">${(price * quantity).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex items-start justify-start gap-2 p-8 mb-4">
                <p className="space-x-2">Cart total:</p>
                <span>
                  ${products.reduce((sum, { price, quantity }) => {
                    return sum + (price * quantity);
                  }, 0).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Cart;
