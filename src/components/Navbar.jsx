import { Link } from "react-router"

const Navbar = () => {
  return (
    <>
        <nav className="navbar">

            <div className="nav-links">
                
                {/* old way: */}
                {/* <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a> */}

                {/* new way: */}
                {/* for internal links (different pages in your application) use the Link tag to make it so your page doens't need to load when navigating */}
                {/* instead React-Router will swap out the current component with the one we are trying to navigate to via the path we st up in "to" */}
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                {/* for external links use a tag */}
                <Link to="/games">Games</Link>

                {/* for external links use a tag */}
                <a href="https://www.google.com/">Google</a>

            </div>

        </nav>
    </>
  )
}

export default Navbar