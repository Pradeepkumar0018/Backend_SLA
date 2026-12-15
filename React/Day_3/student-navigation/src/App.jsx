import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import DashboardLayout from './components/DashboardLayout'

import Home from './pages/Home'
import Students from './pages/Students'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import StudentDetails from './pages/StudentDetails'
import NotFound from './pages/NotFound'

function App() {

    return (
        <>
            <Navbar />

            <Routes>

                {/* Task 1 - Normal Navigation */}

                <Route path="/" element={<Home />} />

                <Route path="/students" element={<Students />} />

                <Route path="/about" element={<About />} />

                <Route path="/contact" element={<Contact />} />


                {/* Task 2 - Login */}

                <Route path="/login" element={<Login />} />


                {/* Nested Routing */}

                <Route path="/dashboard" element={<DashboardLayout />}>

                    <Route index element={<Dashboard />} />

                    <Route path="profile" element={<Profile />} />

                    <Route path="settings" element={<Settings />} />

                </Route>


                {/* Dynamic Routing */}

                <Route path="/student/:id" element={<StudentDetails />} />


                {/* 404 Page */}

                <Route path="*" element={<NotFound />} />

            </Routes>
        </>
    )
}

export default App