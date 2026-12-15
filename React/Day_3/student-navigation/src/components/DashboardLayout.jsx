import { Link, Outlet } from 'react-router-dom'

function DashboardLayout() {

    return (
        <div>
            <h1>Dashboard</h1>

            <nav>
                <Link to="/dashboard">Overview</Link>

                <Link to="/dashboard/profile">Profile</Link>

                <Link to="/dashboard/settings">Settings</Link>
            </nav>

            <Outlet />
        </div>
    )
}

export default DashboardLayout