import type { AppProps } from "next/app"
import "bootstrap/dist/css/bootstrap.min.css"
import "../styles/globals.css"
import { AppProvider } from "../context/AppContext"
import NavbarWrapper from "../components/NavbarWrapper"

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <AppProvider>
      <NavbarWrapper>
        <Component {...pageProps} />
      </NavbarWrapper>
    </AppProvider>
  )
}
