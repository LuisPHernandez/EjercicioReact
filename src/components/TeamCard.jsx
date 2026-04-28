import { Link } from "react-router-dom"
import "./TeamCard.css"

function TeamCard({ team }) {
    return (
        <div
            className="card"
            style={{
                background: `linear-gradient(45deg, #${team.PrimaryColor} 15%, #${team.SecondaryColor})`
            }}
        >
            <img src={team.WikipediaLogoUrl} className="card-img-top" alt={team.Name} />

            <div className="card-body">
                <h5 className="card-title">{team.FullName}</h5>

                <p className="card-text">
                    {team.Conference + team.Division}
                </p>

                <Link to={`/items/${team.TeamID}`}>
                    <button>Detalles</button>
                </Link>
            </div>
        </div>
    )
}

export default TeamCard