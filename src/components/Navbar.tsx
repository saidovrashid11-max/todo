export default function Navbar({ user, logout }: any) {
    const role = user?.email === "admin@gmail.com" ? "Admin" : "User"
    return (
        <div className="navbar">
            <div>
                <h2>{user.email}</h2>
                <div className="user-role">{role}</div>
            </div>
            <button onClick={logout}>Logout</button>
        </div>
    )
}