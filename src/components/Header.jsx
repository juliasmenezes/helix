import './Header.css';
import { Bell, Zap, Search } from 'lucide-react';

export function Header({search, setSearch}) {
    return (
        <header className='helix-header'>
            <div className="user-info">
                <h3>Bem-vindo, <span className="destaque">Valero</span></h3>
            </div>

            <div className="search-bar">
                <Search size={18} color='#94a3b8' />
                <input type="text" placeholder='Buscar canal...' value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>

            <div className="header-actions">
                <div className="badge">
                    <Zap size={14} />
                    <span>Assinatura Ativa</span>
                </div>
                <button className='notificacoes'>
                    <Bell size={20}/>
                </button>
            </div>
        </header>
    )
};