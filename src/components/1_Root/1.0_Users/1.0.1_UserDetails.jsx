import React from "react";
import { Link, useLoaderData } from "react-router";
import User from "./1.0.2_User";

const UserDetails = () => {
  // const { id, firstName, lastName, username } = oneOfUsers;
  const u = useLoaderData();
  console.log(u);
  return (
    <div className="flex flex-col items-center">
      <User oneOfUsers={u}></User>
      <Link to={`/users`} className="texl-xl btn btn-soft btn-accent">
        Back to the origin
      </Link>
    </div>
  );
};

export default UserDetails;
