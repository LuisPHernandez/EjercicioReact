import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { useParams } from "react-router-dom"
import StadiumInfo from "../components/StadiumInfo"
import TeamBadge from "../components/TeamBadge"
import { getTeamById } from "../data/teamsApi"
import "./ItemDetail.css"

function ItemDetail() {
    const navigate = useNavigate()
    const { id } = useParams()
    const [team, setTeam] = useState(null)

    useEffect(() => {
        getTeamById(id)
            .then(setTeam)
            .catch(error => console.error("Error:", error))
    }, [id])

    if (!team) return <p>Cargando...</p>

    return (
        <div>
            <button onClick={() => navigate(-1)}>← Regresar</button>
            <div className="item-detail">
                <img src={team.WikipediaLogoUrl} alt={team.Name} />
                <h1>{team.FullName}</h1>
                <TeamBadge conference={team.Conference} division={team.Division} />
                <p>Head Coach: {team.HeadCoach}</p>
                <p>Coordinador Ofensivo: {team.OffensiveCoordinator}</p>
                <p>Coordinador Defensivo: {team.DefensiveCoordinator}</p>
                <p>Coach de equipos especiales: {team.SpecialTeamsCoach}</p>
                <StadiumInfo stadium={team.StadiumDetails} />
            </div>
        </div>
    )
}

export default ItemDetail