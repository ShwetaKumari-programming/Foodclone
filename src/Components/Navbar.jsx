import '../styles/Navbar.css'

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-logo">Food</div>
            <ul className='navbar-links'>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </nav>
    )
}
export default Navbar