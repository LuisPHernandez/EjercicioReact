import PropTypes from "prop-types"

function StadiumInfo({ stadium }) {
    if (!stadium) return null

    return (
        <div className="stadium-info">
            <p>🏟️ {stadium.Name}</p>
            <p>📍 {stadium.City}, {stadium.State}</p>
            <p>👥 Capacidad: {stadium.Capacity.toLocaleString()}</p>
            <p>🌿 Superficie: {stadium.PlayingSurface}</p>
        </div>
    )
}

StadiumInfo.propTypes = {
    stadium: PropTypes.shape({
        Name: PropTypes.string,
        City: PropTypes.string,
        State: PropTypes.string,
        Capacity: PropTypes.number,
        PlayingSurface: PropTypes.string,
    })
}

export default StadiumInfo