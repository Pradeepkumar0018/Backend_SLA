import { Link, NavLink } from 'react-router-dom'

function Navbar() {

    return (
        <nav>
            <Link to="/">Home</Link>

            <NavLink to="/students">Students</NavLink>

            <NavLink to="/about">About</NavLink>

            <NavLink to="/contact">Contact</NavLink>

            <NavLink to="/login">Login</NavLink>

            <NavLink to="/dashboard">Dashboard</NavLink>
        </nav>
    )
}

export default Navbar