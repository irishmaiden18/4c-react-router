import { Route, Routes } from 'react-router'
import './App.css'
import About from './components/About'
import Contact from './components/Contact'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Games from './components/Games'
import GameDetails from './components/GameDetails'
import { useState } from 'react'
import NewGame from './components/NewGame'

function App() {

  const [games, setGames] = useState ([
        {
            id: 1,
            title: "Zelda - Wind Waker",
            genre: "Adventure",
            platform: "GameCube"
        },
        {
            id: 2,
            title: "Mass Effect 2",
            genre: "RPG",
            platform: "Xbox 360"
        },
        {
            id: 3,
            title: "Hollow Knight: Silksong",
            genre: "Metroidvania",
            platform: "PC"
        }
    ])



    // function to add a game
    const addGame = (game) => {

      // copy the initial array and then add the new one
      setGames([...games, game])
    }



  return (
    <>

      <h1>React Router</h1>

      <Navbar/>

      {/* Routes allow us to add different individual Route elements so we can create different pages in our React app */}
      {/* each Route takes in a url string path and the element we want to display when our url matches the path */}
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        {/* passing in our games data as props */}
        <Route path="/games" element={<Games games={games}/>} />
        <Route path="/games/new" element={<NewGame addGame={addGame}/>}/>
        {/* Dynamic Route - utilizes dynamic parameters that we can set up :paramName */}
        <Route path="/games/:id" element={<GameDetails games={games}/>} />
        {/* use * for your catch all route */}
        <Route path="*" element={<h1>404NotFound</h1>}/>
      </Routes>

    </>
  )
}

export default App

//355