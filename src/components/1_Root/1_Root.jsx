import "../../index.css"
import React from 'react';
import { Outlet } from 'react-router';
import Header from './1.1_Header/1.1_Header';
import Footer from './1.2_Footer/1.2_Footer';
import Sidebar from './1.3_Sidebar/1.3_Sidebar';

const Root = () => {
    return (
        <div className="space-y-12">
            <Header></Header>
            <div className="flex justify-center gap-7">
                <Sidebar></Sidebar>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;