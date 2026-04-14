import React from "react";
import { Outlet } from 'react-router';


const Phones = () => {
  return (
    <div>
      <h2>I have used these mobiles in my lifetime</h2>
      <Outlet></Outlet>
    </div>
  );
};

export default Phones;
