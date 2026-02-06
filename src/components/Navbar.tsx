import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
    return (
        <nav className="nav">
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontSize: '1.5rem' }}>EcoReparaciones</Link>
                <ul>
                    <li><Link to="/">Dispositivos</Link></li>
                    <li><Link to="/repairs">Reparaciones</Link></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
