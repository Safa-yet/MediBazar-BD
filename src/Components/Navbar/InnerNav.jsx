"use client";

import { signOut, useSession } from '@/lib/auth-client';
import { Handset, Heart, HeartFill, Lock, PersonFill } from '@gravity-ui/icons';
import { Button } from '@heroui/react';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';


const InnerNav = () => {

// For User Session
    const {data,isPending } =useSession() ; 

   
      const userData = data?.user;

   

  
  



  const [open, setOpen] = useState(false);
    const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);


  
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // scroll down → hide navbar
        setShow(false);
      } else {
        // scroll up → show navbar
        setShow(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav className="  z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
      
      <header className="flex h-12 items-center justify-between px-6">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-3">
          <HeartFill className='text-red-500' />
          
          <p className='text-[#9E9FA9] text-sm hidden md:block'>
            Welcome to Medibazare. We provides 
            <span className='text-blue-500 font-bold'> Covid-19</span> medical accessories
          </p>

          <Button className="hidden md:flex">
            <Handset /> +88 0123454645
          </Button>
        </div>

        {/* HAMBURGER BUTTON */}
        <button 
          onClick={() => setOpen(!open)}
          className="md:hidden text-xl"
        >
          ☰
        </button>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-2">
        {
          data? (
            <>
            <h1><span className='text-xs text-gray-500'>Welcome, </span>{userData.name}</h1>
      <Button onClick={()=>signOut()} className='rounded-2xl' >LogOut</Button></>
          ) : 
          (<>
          

          <li>
            <Link href="/auth/signin" className='flex items-center gap-2'>
              <Lock /> Sign In
            </Link>
          </li>
          <li>
            <Link href="/auth/signup" className='flex items-center gap-2'>
              <PersonFill /> Sign Up
            </Link>
          </li>
          <li>
            <Link href="#" className='flex items-center gap-2'>
              <Heart /> Wishlist
            </Link>
          </li>

          </>)
        }
        </ul>
      </header>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden px-6 pb-4">
          <ul className="flex flex-col gap-4">
            <li>
              <Link href="#" className='flex items-center gap-2'>
                <Lock /> Sign In
              </Link>
            </li>
            <li>
              <Link href="#" className='flex items-center gap-2'>
                <PersonFill /> Sign Up
              </Link>
            </li>
            <li>
              <Link href="#" className='flex items-center gap-2'>
                <Heart /> Wishlist
              </Link>
            </li>
          </ul>
        </div>
      )}

    </nav>
  );
};

export default InnerNav;