import { Link } from 'react-router-dom'

function Students() {
    return (
        <div>
            <h1>Students Page</h1>

            <h3>Student List</h3>

            <Link to="/student/101">Student 101</Link>
            <br />
            <Link to="/student/102">Student 102</Link>
            <br />
            <Link to="/student/103">Student 103</Link>
        </div>
    )
}

export default Students