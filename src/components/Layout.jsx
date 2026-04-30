import { NavLink, Outlet } from "react-router-dom"
import { useTheme } from "../context/ThemeContext"
import "./Layout.css"

function Layout() {
    const { theme, toggle: toggleTheme } = useTheme()

    return (
        <div>
            <nav className="navbar">
                <span className="navbar-brand">🏈</span>

                <div className="navbar-links">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/items">Equipos</NavLink>
                </div>

                <button
                    className="theme-toggle"
                    onClick={toggleTheme}
                    title={theme === "light" ? "Modo oscuro" : "Modo claro"}
                >
                    {theme === "light" ? "🌙" : "☀️"}
                </button>
            </nav>

            <main className="main-content">
                <Outlet />
            </main>
        </div>
    )
}

export default Layout