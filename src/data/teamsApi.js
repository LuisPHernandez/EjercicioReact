const API_URL = "https://api.sportsdata.io/v3/nfl/scores/json/AllTeams"

export async function getTeams() {
    const apiKey = import.meta.env.VITE_SPORTSDATA_API_KEY
    const response = await fetch(`${API_URL}?key=${apiKey}`)

    if (!response.ok) {
        throw new Error("No se pudieron cargar los equipos")
    }

    const teams = await response.json()

    return teams.filter(team => team.PrimaryColor !== null)
}

export async function getTeamById(id) {
    const teams = await getTeams()
    return teams.find(team => team.TeamID === Number(id))
}
