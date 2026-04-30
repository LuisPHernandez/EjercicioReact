import PropTypes from "prop-types"

function TeamBadge({ conference, division }) {
    return (
        <span className="team-badge">
            {conference} · {division}
        </span>
    )
}

TeamBadge.propTypes = {
    conference: PropTypes.string.isRequired,
    division: PropTypes.string.isRequired,
}

export default TeamBadge