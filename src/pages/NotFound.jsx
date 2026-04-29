import { Link } from "react-router-dom"

function NotFound() {
    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "100vh",
            textAlign: "center",
            gap: "1rem"
        }}>
            <h1 style={{ fontSize: "8rem", margin: 0, lineHeight: 1 }}>404</h1>
            <h2 style={{ margin: 0 }}>Página no encontrada</h2>
            <p style={{ margin: 0 }}>La página que buscas no existe.</p>
            <Link to="/">
                <button>Volver al inicio</button>
            </Link>
        </div>
    )
}

export default NotFound