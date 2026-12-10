import React, { useEffect, useState } from 'react'
import './CSS/DashboardLayout.css'

import { IoCloseSharp, IoMenu } from "react-icons/io5";
import { RiAccountCircleFill, RiLogoutBoxLine } from "react-icons/ri";
import { IoIosArrowDown } from "react-icons/io";
import { NavLink } from 'react-router-dom';
import axios from 'axios';

const DashboardLayout = ({ children }) => {
    

    const [sidebarOpen, setSidebarOpen] = useState(true)
    //const [timmer,setTimmer]=useState(3000)

    useEffect(()=>{
        

    //const resetTimmer=()=>{setTimmer(60)}

    //const resetTimmer=async()=>{
            //setTimmer(3000)
            //try{
               // const res = await axios.get('http://localhost:4000/api/user/refresh',{
                    //headers:{
                        //'Authorization':localStorage.getItem('token')
                    //}
                //})
               // localStorage.setItem('token',res.data.token)
            //}catch(error){
               // console.log(error);
            //}
        //}

    // window.addEventListener('mousemove',resetTimmer)
    // window.addEventListener('click',resetTimmer)
    // window.addEventListener('keydown',resetTimmer)
    // const timer=setInterval(()=>{
    //     setTimmer((p)=>{
    //         if(p<=1){
    //         clearInterval(timmer);
    //         localStorage.removeItem('token')
    //         window.location.href='/'
    //         return 0
    //         }
    //         return p-1
    //     })
    // },1000) 
    // return ()=>{
    //     clearInterval(timer)
    //     window.removeEventListener('mousemove',resetTimmer)
    //     window.removeEventListener('click',resetTimmer)
    //     window.removeEventListener('keydown',resetTimmer)
    // } 
    if(!localStorage.getItem('token')){
        window.location.href='/'
    }
    },[]) 

    // let time = Math.floor(timmer/10)
    // let min = Math.floor(time/60)
    // let sec=timmer%60

    const handleLogout = async() => {
        try{
            const res = await axios.get('http://localhost:4000/api/user/logout',{
                headers:{
                    'Authorization':localStorage.getItem('token')
                }
            })
            console.log(res)
            if(res.data.success){
                sessionStorage.removeItem('token')
                window.location.href='/'
            }

        }catch(error){
            console.log(error);
        }
    }

    return (
        <div className="dashboardLayout-outer">

            {/* Sidebar */}

            <div className={`dashboardLayout-sidebar ${sidebarOpen ? 'show-sidebar' : ''}`}>

                <div className="sidebar-top">

                    <div className="sidebar-logo">
                        <h1>Dashboard</h1>
                    </div>

                    <button
                        className="mobile-close-btn"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <IoCloseSharp />
                    </button>

                </div>

                {/* Sidebar Menu */}

                <div className="sidebar-menu">

                    <ul>

                        <li>
                            <NavLink
                                to='/dashboard'
                                end
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `navLink ${isActive ? 'active' : ''}`
                                }
                            >
                                Dashboard
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to='/products'
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `navLink ${isActive ? 'active' : ''}`
                                }
                            >
                                Products
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to='/orders'
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `navLink ${isActive ? 'active' : ''}`
                                }
                            >
                                Orders
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to='/users'
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `navLink ${isActive ? 'active' : ''}`
                                }
                            >
                                Users
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to='/category'
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `navLink ${isActive ? 'active' : ''}`
                                }
                            >
                                Categories
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to='/contacts'
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `navLink ${isActive ? 'active' : ''}`
                                }
                            >
                                Contacts
                            </NavLink>
                        </li>

                    </ul>

                </div>

                {/* Logout */}

                <div className="sidebar-bottom">

                    <button onClick={handleLogout}>
                        <RiLogoutBoxLine />
                        Logout
                    </button>

                </div>

            </div>

            {/* Mobile Overlay */}

            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}

            {/* Main Section */}

            <div className="dashboardLayout-main">

                {/* Header */}

                <div className="dashboardLayout-header">

                    <div className="header-first">

                        <button
                            className="sidebar-close-btn"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                        >
                            {sidebarOpen ? <IoCloseSharp /> : <IoMenu />}
                        </button>

                        <h1>Welcome Back Admin!</h1>

                    </div>

                    {/* Admin Profile */}

                    <div className="dashboardLayoutAdmin">

                        <RiAccountCircleFill />
                       {/* <p>{min}:{String(sec).padStart(2,0)}</p>*/} 

                        <span>Admin</span>

                        <IoIosArrowDown />

                    </div>

                </div>

                {/* Content */}

                <div className="dashboardLayout-content">

                    {children}

                </div>

            </div>

        </div>
    )
}

export default DashboardLayout
