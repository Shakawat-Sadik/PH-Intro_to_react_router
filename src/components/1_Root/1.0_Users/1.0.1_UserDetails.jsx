import React from "react";
import { Link, useLoaderData, useNavigate } from "react-router";
import User from "./1.0.2_User";

const UserDetails = () => {
  // const nav = useNavigate(); //for the blind button navigation at line 17
  const u = useLoaderData(); // console.log(u); //{id: 2, firstName: 'Michael', lastName: 'Williams', maidenName: '', age: 36,…}

  return (
    <div className="flex flex-col items-center gap-10">
      <User oneOfUsers={u}></User>
      <Link to={`/users`} className="text-xl btn btn-soft btn-active">
        Back to the origin
      </Link>
      {/* <button className="btn btn-soft btn-active" onClick={() => nav(-1)}>Back to the origin</button>*/}
    </div> 
  );
};

export default UserDetails;
