
import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';

const OliveBranchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-gold-400">
        <path d="M12.52 12.52a2.4 2.4 0 1 0-3.4-3.4c-4.4 4.4-4.4 4.4 0 0Z"/><path d="M9.12 9.12c4.4 4.4 4.4 4.4 0 0Z"/><path d="M12 22A10 10 0 0 0 22 12"/><path d="M16.5 16.5a2.4 2.4 0 1 0-3.4-3.4c-4.4 4.4-4.4 4.4 0 0Z"/><path d="M13.1 13.1c4.4 4.4 4.4 4.4 0 0Z"/><ellipse cx="12" cy="12" rx="10" ry="10"/>
    </svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
);

const NavItem: React.FC<{ to: string; children: React.ReactNode; onClick: () => void }> = ({ to, children, onClick }) => {
    const activeClass = "bg-olive-green-700 text-white";
    const inactiveClass = "text-olive-green-100 hover:bg-olive-green-700 hover:text-white";
    return (
        <NavLink
            to={to}
            onClick={onClick}
            className={({ isActive }) => `${isActive ? activeClass : inactiveClass} group flex items-center px-4 py-3 text-lg font-medium rounded-md transition-colors duration-150`}
        >
            {children}
        </NavLink>
    );
};

const Layout: React.FC = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navItems = [
        { path: '/', name: 'Dashboard' },
        { path: '/stock', name: 'Stock' },
        { path: '/sales', name: 'Ventas' },
        { path: '/expenses', name: 'Gastos' },
        { path: '/reports', name: 'Reportes' },
    ];

    return (
        <div className="flex h-screen bg-slate-50 text-slate-800">
            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden" onClick={() => setSidebarOpen(false)}></div>}

            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-200 ease-in-out z-30 w-64 bg-olive-green-900 text-white flex flex-col`}>
                <div className="flex items-center justify-center h-20 border-b border-olive-green-800 px-4">
                    <OliveBranchIcon />
                    <h1 className="text-2xl font-bold ml-2 text-gold-50">Gestión Zaitun</h1>
                </div>
                <nav className="flex-1 px-4 py-6 space-y-2">
                    {navItems.map(item => (
                        <NavItem key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}>
                            {item.name}
                        </NavItem>
                    ))}
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="flex justify-between md:justify-end items-center h-16 bg-white border-b border-slate-200 px-6">
                    <button className="md:hidden text-slate-500" onClick={() => setSidebarOpen(true)}>
                        <MenuIcon />
                    </button>
                    <div className="text-right">
                        <p className="font-semibold">Mi Emprendimiento</p>
                    </div>
                </header>
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-100 p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
