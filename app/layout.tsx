import "bootstrap/dist/css/bootstrap.min.css"
// import "bootstrap/dist/js/bootstrap.bundle.min.js"
import "./globals.css"
import { ReactNode } from "react"
import { AppProvider } from "../context/AppContext"
import NavbarWrapper from "../components/NavbarWrapper"

export const metadata = {
  title: "MyStore - Next.js E-Commerce",
  description: "App Router + Pages Router Hybrid",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-light">
        <AppProvider>
          <NavbarWrapper>
            
            {children}</NavbarWrapper>
        </AppProvider>
      </body>
    </html>
  )
}
