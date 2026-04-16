import React from "react";
import { Link } from "react-router";

const User = ({ oneOfUsers }) => {
  // 1. Guard Clause: If data isn't ready, don't try to render the UI.
  if (!oneOfUsers) { //Failsafe for the input coming from the param
    return (
      <div className="p-4 border border-dashed border-gray-300 text-gray-500">
        Couldn't load user data...
        :/
      </div>
    );
  }
  const u = oneOfUsers; //whatever object it receives from the parameter. I can send an object through prop from where I import the `User` component, that can be `0` or `1.0.1_UserDetails.jsx`. Point to be noted, the 
  return (
    <div className="flex flex-col">
      <h3 className="text-2xl grid grid-cols-[1fr_auto_1fr] items-center gap-4 w-full mx-auto">
        <span className="text-right">User {u.id}</span>
        <span className="px-1 text-center">:</span>
        <span className="text-left">
          {u.firstName} {u.lastName}
        </span>
      </h3>
      <ul className="flex flex-col items-center">
        {Object.keys(u).map((keyName, index) =>
          <li key={index} className="list-none grid grid-cols-[1fr_auto_1fr] items-center">
            <strong className="text-right">{keyName}</strong>
            <span className="text-center px-1">:</span>
            <span className="text-left">{String(u[keyName])}</span>
            {/* {console.log(u.id)} */}
            {/* {console.log(String(u[keyName]))} */}
          </li>
        )}
      </ul>
    </div>
  );
};

export default User;