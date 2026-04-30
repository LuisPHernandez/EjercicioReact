import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import TeamCard from "../components/TeamCard"
import "./Items.css"

function Items() {
    const navigate = useNavigate()
    const [teams, setTeams] = useState([])
    const [search, setSearch] = useState("")
    const [conference, setConference] = useState("Todos")

    useEffect(() => {
        const apiKey = import.meta.env.VITE_SPORTSDATA_API_KEY
        fetch(`https://api.sportsdata.io/v3/nfl/scores/json/AllTeams?key=${apiKey}`)
            .then(response => response.json())
            .then(data => {
                const activeTeams = data.filter(team => team.PrimaryColor !== null)
                setTeams(activeTeams)
            })
            .catch(error => console.error("Error:", error))
    }, [])

    const filteredTeams = teams.filter(team =>
        team.FullName.toLowerCase().includes(search.toLowerCase()) &&
        (conference === "Todos" || team.Conference === conference)
    )

    return (
        <div>
            <button onClick={() => navigate(-1)}>← Regresar</button>
            <h1>Equipos</h1>

            <input
                className="search-input"
                type="text"
                placeholder="Buscar equipo..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                className="select-filter"
                value={conference}
                onChange={(e) => setConference(e.target.value)}
            >
                <option value="Todos">Todos</option>
                <option value="AFC">AFC</option>
                <option value="NFC">NFC</option>
            </select>

            <ul className="all-teams">
                {filteredTeams.map(team => (
                    <li key={team.TeamID}>
                        <TeamCard team={team} />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Items