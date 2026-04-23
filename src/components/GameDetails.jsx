import { Link, useParams } from "react-router"

const GameDetails = ({games}) => {

    // get access to our id parameter
    // const {paramNAme} = useParams()
    // usePArams gives us access to the parameters we set up in our Route
    const {id} = useParams()

    // utilize our parameter to search through our list of games and get back the one whose id matches our parameter
    const game = games.find((game) => game.id === Number(id))


    
    // if game isn't found,
    // this stops the rest of the comonenet content from displaying because the return statement is in the component scope rather than a function's scope
    if(!game) {

        // return the following
        return <h1>Game NOT found!</h1>
    }



    return (
        <>
            <h1>{game.title}</h1>
            <p>Genre: {game.genre}</p>
            <p>Platform: {game.platform}</p>
            <Link to="/games"><button>Go Back!</button></Link>
        </>
  )
}

export default GameDetails