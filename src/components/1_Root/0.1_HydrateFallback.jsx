import React from "react";

const HydrateFallback = () => {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <span className="loading loading-infinity loading-lg"></span>
    </div>
  );
};

export default HydrateFallback;
