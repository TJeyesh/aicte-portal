import { Link, useLocation, Outlet } from 'react-router-dom';
import { Bot, FileText, Home as HomeIcon, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { name: 'Home', path: '/', icon: HomeIcon },
        { name: 'Documents', path: '/documents', icon: FileText },
    ];

    const isActive = (path) => {
        if (path === '/' && location.pathname !== '/') return false;
        return location.pathname.startsWith(path);
    }

    return (
        <nav className="fixed w-full z-50 bg-brand-bg/80 backdrop-blur-md border-b border-brand-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                            <div className="w-8 h-8 rounded bg-gradient-to-br from-brand-dark to-brand flex items-center justify-center text-black font-bold">
                                A
                            </div>
                            <span className="text-white font-bold text-xl tracking-tight">AICTE <span className="text-brand">Portal</span></span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isActive(item.path)
                                            ? 'text-brand bg-brand-surface'
                                            : 'text-gray-300 hover:text-white hover:bg-brand-surface/50'
                                        }`}
                                >
                                    <item.icon className="w-4 h-4" />
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-brand-surface focus:outline-none"
                        >
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-brand-bg border-b border-brand-surface">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                onClick={() => setIsOpen(false)}
                                className={`flex items-center gap-2 block px-3 py-2 rounded-md text-base font-medium ${isActive(item.path)
                                        ? 'text-brand bg-brand-surface'
                                        : 'text-gray-300 hover:text-white hover:bg-brand-surface/50'
                                    }`}
                            >
                                <item.icon className="w-4 h-4" />
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

const Footer = () => (
    <footer className="bg-brand-surface py-8 mt-auto border-t border-brand-dark/20">
        <div className="max-w-7xl mx-auto px-4 text-center text-brand-text-muted text-sm">
            <p>&copy; 2024 AICTE Portal. All rights reserved.</p>
            <div className="mt-2 flex justify-center space-x-4">
                <a href="#" className="hover:text-brand transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-brand transition-colors">Terms of Service</a>
            </div>
        </div>
    </footer>
)

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow pt-16">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
