"use client"

import { useState } from "react"
import { useAppContext } from "../context/AppContext"
import { useRouter } from "next/router"

export default function Login() {
  const { login } = useAppContext()
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    if (!name.trim()) return

    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 500))

    login(name.trim())
    router.push("/")
  }

  return (
    <div className="py-5 min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <div className="text-center mb-5">
                  <h1 className="h3 fw-bold">Login</h1>
                  <p className="text-muted">Enter your name to continue</p>
                </div>

                <div className="mb-4">
                  <input
                    className="form-control form-control-lg"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={loading}
                  />
                </div>

                <button
                  className="btn btn-primary btn-lg w-100 py-3"
                  onClick={handleLogin}
                  disabled={!name.trim() || loading}
                >
                  {loading ? "Signing in..." : "Login"}
                </button>

                <div className="text-center mt-4">
                  <p className="text-muted">
                    Demo only – any name will log you in.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
