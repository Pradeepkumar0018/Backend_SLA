
import React from "react";

// Task 1 - Welcome Component
function Welcome() {
    return <h1>Welcome to React</h1>;
}

// Task 2 - Student Profile Component
function StudentProfile() {
    return (
        <div>
            <h2>Student Profile</h2>
            <p>Name: Pradeep</p>
            <p>Course: Full Stack Development</p>
            <p>Class Timing: 10 AM - 12 PM</p>
        </div>
    );
}

// Task 3 - Navbar Component
function Navbar() {
    return <h2>Student Portal</h2>;
}

// Footer Component
function Footer() {
    return <p>© Student Portal</p>;
}

// Main App Component
function App() {
    return (
        <div>
            <Welcome />
            <Navbar />
            <StudentProfile />
            <Footer />
        </div>
    );
}

export default App;
