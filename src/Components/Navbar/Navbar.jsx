"use client";
import { useState } from "react";
import { Button, Drawer, Label, SearchField } from "@heroui/react";
import Image from "next/image";
import NavLogo from "../../../public/img/logomed.png";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ellipsis, ShoppingCart, TextAlignJustify } from "@gravity-ui/icons";




const Navbar = () => {

  const pathName = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
      <header className="flex sm:flex-row-reverse md:flex-row h-16 items-center justify-between px-6">
        <div className="flex items-center gap-4 justify-between ">
          <button
            className="hidden "
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="sr-only">Menu</span>
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
          <div className="">
            <Image src={NavLogo} alt="MediBazar Logo" width={200}></Image>
          </div>
          {/* Right side */}
        </div>
        <ul className="hidden items-center gap-4 md:flex">
               <Link href="/" className={`${pathName == "/" ? "text-black" : "text-gray-500 "} font-bold `} >Home</Link>
    <Link href="/about"  className={`${pathName == "/about" ? "text-black" : "text-gray-500 "} font-bold `} >About</Link>
    <Link href="/shop"  className={`${pathName == "/shop" ? "text-black" : "text-gray-500 "} font-bold `} >Shop</Link>
    <Link href="/contact"  className={`${pathName == "/contact"  ? "text-black" : "text-gray-500 "} font-bold `} >Contact</Link>
          {/* Search Field */}
          <SearchField name="search">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input
                className="w-[280px]"
                placeholder="Search..."
              />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          {/* Drawer */}
          <Drawer>
            <Button variant="secondary">
              <TextAlignJustify></TextAlignJustify>
            </Button>
            <Drawer.Backdrop>
              <Drawer.Content placement="right">
                <Drawer.Dialog>
                  <Drawer.Header>
                    <Drawer.Heading>Drawer Title</Drawer.Heading>
                  </Drawer.Header>
                  <Drawer.Body>
                    <p>
                      This is a bottom drawer built with React Arias Modal
                      component. It slides up from the bottom of the screen with
                      a smooth CSS transition.
                    </p>
                  </Drawer.Body>
                  <Drawer.Footer>
                    <Button slot="close" variant="secondary">
                      Cancel
                    </Button>
                    <Button slot="close">Confirm</Button>
                  </Drawer.Footer>
                </Drawer.Dialog>
              </Drawer.Content>
            </Drawer.Backdrop>
          </Drawer>

          {/* Card Btn */}
          <Button className="px-6 text-xl items-center justify-center flex">
            <ShoppingCart></ShoppingCart>
           
            <span>Cart</span>
          </Button>
        </ul>
      </header>
      {isMenuOpen && (
        <div className="border-t border-separator md:hidden">
          <ul className="flex flex-col gap-2 p-4">{Links}</ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
