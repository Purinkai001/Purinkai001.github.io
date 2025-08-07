// src/components/Navbar.jsx
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const activeLinkStyle = {
        color: '#3b82f6',
        textDecoration: 'underline',
    };

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <NavLink to="/" className="text-2xl font-bold text-gray-800">
                        QuizApp ✨
                    </NavLink>
                    <nav>
                        <ul className="flex items-center space-x-6 text-lg font-medium text-gray-600">
                            <li>
                                <NavLink to="/" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>
                                    Home
                                </NavLink>
                            </li>
                            {/* NEW LINK */}
                            <li>
                                <NavLink to="/flashcards" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>
                                    Flashcards
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/analytics" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>
                                    Analytics
                                </NavLink>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Navbar;