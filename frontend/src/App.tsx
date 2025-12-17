import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './App.css'

// Placeholder Components
const Login = () => <div className="p-4"><h1>Login Page</h1><Link to="/dashboard" className="text-blue-500">Go to Dashboard</Link></div>
const Dashboard = () => <div className="p-4"><h1>Dashboard</h1><p>Welcome to Clueso Clone</p></div>

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50">
                <nav className="bg-white shadow p-4">
                    <div className="container mx-auto flex justify-between">
                        <Link to="/" className="text-xl font-bold">Clueso Clone</Link>
                        <div>
                            <Link to="/login" className="mr-4">Login</Link>
                            <Link to="/dashboard">Dashboard</Link>
                        </div>
                    </div>
                </nav>
                <Routes>
                    <Route path="/" element={<div className="p-10 text-center"><h1 className="text-4xl">Welcome to Clueso Clone</h1></div>} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                </Routes>
            </div>
        </Router>
    )
}

export default App
