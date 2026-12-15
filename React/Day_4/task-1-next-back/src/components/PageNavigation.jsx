import { Link, useNavigate } from 'react-router-dom'

function PageNavigation() {
    const navigate = useNavigate()

    return (
        <div>
            <button onClick={() => navigate(-1)}>Back</button>{' '}
            <button onClick={() => navigate(1)}>Next</button>

            <p>Go to a page:</p>

            <Link to="/">Home</Link>{' '}
            <Link to="/about">About</Link>{' '}
            <Link to="/contact">Contact</Link>
        </div>
    )
}

export default PageNavigation
