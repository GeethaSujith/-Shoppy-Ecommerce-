import "bootstrap/dist/css/bootstrap.min.css"
import "./globals.css"
import { ReactNode } from "react"
import { AppProvider } from "../context/AppContext"
import NavbarWrapper from "../components/NavbarWrapper"

export const metadata = {
   title: 'Shoppy - Dubai Online Store',
  description: 'Dubai favorite online shopping',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-light min-h-screen">
        <AppProvider>
          <NavbarWrapper>
            
            {children}
            
            </NavbarWrapper>
        </AppProvider>
      </body>
    </html>
  )
}
