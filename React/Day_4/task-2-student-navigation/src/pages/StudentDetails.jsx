import { useNavigate, useParams } from 'react-router-dom'

function StudentDetails() {
    const { id } = useParams()
    const navigate = useNavigate()
    const studentId = Number(id)

    return (
        <div>
            <h1>Student {id}</h1>

            <button
                onClick={() => navigate(`/student/${studentId - 1}`)}
                disabled={studentId === 101}
            >
                Back
            </button>{' '}

            <button
                onClick={() => navigate(`/student/${studentId + 1}`)}
                disabled={studentId === 103}
            >
                Next
            </button>
        </div>
    )
}

export default StudentDetails
