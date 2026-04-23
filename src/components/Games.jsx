import { useState } from "react"
import { Link } from "react-router"

const Games = ({games}) => {

    // const [games, setGames] = useState ([
    //     {
    //         id: 1,
    //         title: "Zelda - Wind Waker",
    //         genre: "Adventure",
    //         platform: "GameCube"
    //     },
    //     {
    //         id: 2,
    //         title: "Mass Effect 2",
    //         genre: "RPG",
    //         platform: "Xbox 360"
    //     },
    //     {
    //         id: 3,
    //         title: "Hollow Knight: Silksong",
    //         genre: "Metroidvania",
    //         platform: "PC"
    //     }
    // ])

    return (
        <>
            <h2>List of Games:</h2>
            <ol>
                {games.map((game) => (
                    <Link to={`/games/${game.id}`}>
                        <li key={game.id}>
                            <h3>Title: {game.title}</h3>
                        </li>
                    </Link>
                ))}
            </ol>
            <Link to="/games/new">
                <button>Add New Game</button>
            </Link>
        </>
    )
}

export default Games