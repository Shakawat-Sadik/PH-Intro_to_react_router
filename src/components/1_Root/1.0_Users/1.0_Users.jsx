import { Suspense } from "react";
import { Link, useLoaderData } from "react-router";
import User from "./1.0.2_User";
// import UserDetails from "./1.0.1_UserDetails";
// import Cart from "../1.5_Cart/1.5_Cart";

const Users = () => {
  const { users } = useLoaderData();
  //   console.log(users);
  //   users.map(u=>console.log(u));
  return (
    <div className="border w-full">
      <h2>This is the list of our users</h2>
      <Suspense fallback={<span className="loading loading-infinity loading-lg"></span>}>
        <div className="flex flex-col items-center gap-5">
          {users?.map((u, i) => (
            <div key={i} className="flex flex-col items-center gap-5 m-5 p-5">
              <User oneOfUsers={u}></User>
              <div className="flex justify-around">
                <Link to={`/users/${u.id}`} className="btn btn-soft btn-accent">
                  Find Details
                </Link>
                <Link to={`/cart/${u.id}`} className="btn btn-soft btn-accent">
                  Find Details
                </Link>
              </div>
            </div>
          ))}
          {/*{`/users/${u.id}} follows the route definition of main.jsx:40 | "users/:userid"*/}
        </div>
      </Suspense>
    </div>
  );
};

export default Users;
