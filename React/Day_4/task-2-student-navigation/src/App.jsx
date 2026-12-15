import { Routes, Route, Navigate } from 'react-router-dom'
import StudentDetails from './pages/StudentDetails'

function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/student/101" />} />
            <Route path="/student/:id" element={<StudentDetails />} />
        </Routes>
    )
}

export default App
