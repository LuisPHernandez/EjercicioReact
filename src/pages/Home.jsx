import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { Link } from "react-router-dom"
import TeamCard from "../components/TeamCard"
import "./Home.css"

function Home() {
    const navigate = useNavigate();
    const [teams, setTeams] = useState([]);
    const [featuredTeams, setFeaturedTeams] = useState([]);

    useEffect(() => {
        const apiKey = import.meta.env.VITE_SPORTSDATA_API_KEY
        fetch(`https://api.sportsdata.io/v3/nfl/scores/json/AllTeams?key=${apiKey}`)
            .then(response => response.json())
            .then(data => {
                const activeTeams = data.filter(team => team.PrimaryColor !== null)
                setTeams(activeTeams)

                const shuffled = [...activeTeams].sort(() => Math.random() - 0.5)
                const selected = shuffled.slice(0, 3)

                setFeaturedTeams(selected)
            })
            .catch(error => {
                console.error("Error cargando equipos:", error)
            })
    }, [])

    function handleRandomTeam() {
        const random = teams[Math.floor(Math.random() * teams.length)]
        navigate(`/items/${random.TeamID}`)
    }

    return (
        <div>
            <h1>Los equipos de la NFL</h1>

            <p>Explora equipos activos de la NFL</p>

            <h2>Algunos equipos</h2>

            <ul className="featured-teams">
                {featuredTeams.map(team => (
                    <li key={team.TeamID}>
                        <TeamCard team={team} />
                    </li>
                ))}
            </ul>

            <div className="btns">
                <Link to="/items">
                    <button>Ver todos los equipos</button>
                </Link>

                <button onClick={handleRandomTeam}>Ver detalle de un equipo aleatorio</button>
            </div>
        </div>
    )
}

export default Home