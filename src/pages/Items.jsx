import { useEffect, useState } from "react"
import TeamCard from "../components/TeamCard"
import "./Items.css"

function Items() {
    const [teams, setTeams] = useState([])

    useEffect(() => {
        fetch("https://api.sportsdata.io/v3/nfl/scores/json/AllTeams?key=c91dddfa166249b19b8079f3f116427e")
            .then(response => response.json())
            .then(data => {
                const activeTeams = data.filter(team => team.PrimaryColor !== null)
                setTeams(activeTeams)
            })
            .catch(error => console.error("Error:", error))
    }, [])

    return (
        <div>
            <h1>Equipos</h1>
            <ul className="all-teams">
                {teams.map(team => (
                    <li key={team.TeamID}>
                        <TeamCard team={team} />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Items