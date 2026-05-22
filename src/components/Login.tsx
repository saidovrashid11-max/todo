import { useState } from "react"
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth"
import { auth } from "../firebase"

const demoAccounts = [
    { label: "Admin", email: "admin@gmail.com", password: "222222" },
    { label: "User 1", email: "user1@gmail.com", password: "123456" },
    { label: "User 2", email: "user2@gmail.com", password: "123456" },
    { label: "User 3", email: "user3@gmail.com", password: "123456" },
    { label: "User 4", email: "user4@gmail.com", password: "123456" }
]

export default function Login({ setUser }: any) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const handleAuthError = (err: any) => {
        const code = err?.code || ""
        switch (code) {
            case "auth/email-already-in-use": return "This email is already registered. Please login instead."
            case "auth/invalid-credential":
            case "auth/wrong-password": return "Wrong password. For demo users use password 123456."
            case "auth/user-not-found": return "User not found. Press Register or use a demo button."
            case "auth/invalid-email": return "The email address is invalid."
            default: return err?.message || "Authentication failed."
        }
    }

    const login = async () => {
        if (!email.trim() || !password.trim()) {
            setError("Enter email and password")
            return
        }
        setError("")
        try {
            const res = await signInWithEmailAndPassword(auth, email, password)
            setUser(res.user)
        } catch (err: any) {
            console.error(err)
            setError(handleAuthError(err))
        }
    }

    const register = async () => {
        if (!email.trim() || !password.trim()) {
            setError("Enter email and password")
            return
        }
        setError("")
        try {
            const res = await createUserWithEmailAndPassword(auth, email, password)
            setUser(res.user)
        } catch (err: any) {
            console.error(err)
            setError(handleAuthError(err))
        }
    }

    const loginDemo = async (demoEmail: string, demoPassword: string) => {
        setError("")
        setEmail(demoEmail)
        setPassword(demoPassword)
        try {
            const res = await signInWithEmailAndPassword(auth, demoEmail, demoPassword)
            setUser(res.user)
        } catch (err: any) {
            if (err?.code === "auth/user-not-found") {
                try {
                    const res = await createUserWithEmailAndPassword(auth, demoEmail, demoPassword)
                    setUser(res.user)
                } catch (createErr: any) {
                    console.error(createErr)
                    setError(handleAuthError(createErr))
                }
            } else {
                console.error(err)
                setError(handleAuthError(err))
            }
        }
    }

    return (
        <div className="login">
            <div className="login-box">
                <h1>Task Manager</h1>
                <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
                <div className="demo-info">Demo users use password <strong>123456</strong>.</div>
                <div className="demo-buttons">
                    {demoAccounts.map(demo => (
                        <button key={demo.email} type="button" className="demo-button" onClick={() => loginDemo(demo.email, demo.password)}>
                            {demo.label}
                        </button>
                    ))}
                </div>
                <button type="button" onClick={login}>Login</button>
                <button type="button" onClick={register}>Register</button>
                {error && <div className="login-error">{error}</div>}
            </div>
        </div>
    )
}