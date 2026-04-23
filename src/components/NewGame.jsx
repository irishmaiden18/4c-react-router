import { useState } from "react"
import { useNavigate } from "react-router"

const NewGame = ({addGame}) => {

    const [formData, setFormData] = useState({
        title: "",
        genre: "",
        platform: ""
    })

    // custom hook that lets us programatically navigate through our routes
    const navigate = useNavigate()



    // handle change function to track the changes to the fields in the new game form
    const handleChange = (event) => {

        //destructure name and value from target to get the data so we can refer to them as name and value
        const {name, value} = event.target
        
        // create an updatedFormData variable to hold the exisiting form data as well as the change
        const updatedFormData = {
            ...formData,
            [name]: value
        }

        // set formData to the updatedFormData
        setFormData(updatedFormData)
    }



    // a function for submitting data
    const handleSubmit = (event) => {

        // prevent the page refresh
        event.preventDefault()

        // create a new game and populate it with the data from formData we get from the form.
        const newGame = {
            // use the data as a unique ID
            id: Date.now(),
            title: formData.title,
            genre: formData.genre,
            platform: formData.platform
        }

        // add new game to games list
        addGame(newGame)

        // call navigate with /games to bring us to games list page
        navigate("/games")

    }



    return (
        <>
            <h1>New Game</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Enter a Game Title: </label>
                    <input 
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Genre: </label>
                    <input 
                        type="text"
                        name="genre"
                        value={formData.genre}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Platform: </label>
                    <input 
                        type="text" 
                        name="platform"
                        value={formData.platform}
                        onChange={handleChange}
                    />
                </div>
                <button>Submit</button>
            </form>
        </>
    )
}

export default NewGame