import "../../index.css";
import React from "react";
import { Outlet, useNavigation } from "react-router";
import Header from "./1.1_Header/1.1_Header";
import Footer from "./1.2_Footer/1.2_Footer";
import Sidebar from "./1.3_Sidebar/1.3_Sidebar";

const Root = () => {
  const navn = useNavigation();
  const isNavn = Boolean(navn.location);
  console.dir(navn);
  return (
    <div className="flex flex-col items-center space-y-12">
      <Header></Header>
      <div className="grid grid-cols-[auto_auto] gap-8">
        <Sidebar></Sidebar>
        <div>
          {isNavn && <span className="loading loading-ring loading-lg"></span>}
          <Outlet></Outlet>
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Root;

/**
 * 1. use: userPromise > Suspense > Promise > use(usersPromise)
 * 2. [ lesser used these days, <react-19 way of calling api ]  useState + useEffect (()=>{},[])
 * 3. Set loader in the route definition: ; Load data before router component is rendered
 */
