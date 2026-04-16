import './Sidebar.css';
import { LayoutDashboard, Heart, User } from 'lucide-react';

export function Sidebar({ activeTab, setActiveTab }) {
    return (
        <aside className="helix-sidebar">
            <h2 className="logo">HELIX</h2>

            <nav>
                <div className={`nav-item ${activeTab === 'dash' ? 'active' : ''}`} onClick={() => setActiveTab('dash')}>
                    <LayoutDashboard size={20} />Dashboard</div>
                <div className={`nav-item ${activeTab === 'favorites' ? 'active' : ''}`} onClick={() => setActiveTab('favorites')}>
                    <Heart size={20} />Favoritos</div>
                <div className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
                    <User size={20} />Perfil</div>
            </nav>
        </aside>
    )
}