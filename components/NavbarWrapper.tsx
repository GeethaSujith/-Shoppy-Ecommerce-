"use client"

import { ReactNode } from "react"
import Navbar from "./Navbar"
import { useAppContext } from "../context/AppContext"
import { usePathname } from "next/navigation"

interface NavbarWrapperProps {
  children: ReactNode
}

const NavbarWrapper = ({ children }: NavbarWrapperProps) => {
  const { cart, user, logout } = useAppContext()
  const pathname = usePathname()

  let activePage:
    | "home"
    | "products"
    | "cart"
    | "about"
    | "contact"
    | "login" = "home"

  if (pathname?.startsWith("/products")) activePage = "products"
  else if (pathname?.startsWith("/cart")) activePage = "cart"
  else if (pathname?.startsWith("/about")) activePage = "about"
  else if (pathname?.startsWith("/contact")) activePage = "contact"
  else if (pathname?.startsWith("/login")) activePage = "login"

  return (
    <>
      <Navbar
        cartCount={cart.length}
        activePage={activePage}
        user={user}
        onLogout={logout}
      />
      <main className="container-fluid py-4 min-vh-100">{children}</main>
    </>
  )
}

export default NavbarWrapper
