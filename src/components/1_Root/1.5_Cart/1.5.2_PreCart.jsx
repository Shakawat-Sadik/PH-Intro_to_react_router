import React from "react";

const PreCart = ({ cartUser }) => {
  return (
    <div>
      {cartUser.map((c) => (
        <NavLink key={c.id} to={`users/${c.id}/cart`} className="btn btn-soft">
          Cart for users
        </NavLink>
      ))}
    </div>
  );
};

export default PreCart;
