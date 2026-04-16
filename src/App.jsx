import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import {canaisData} from './data/canais';
import { CanaisCard } from './components/CanaisCard';
import AOS from 'aos';
import "aos/dist/aos.css";
import './App.css';

function App() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState("dash");

  const filteredCanais = canaisData
  .filter(() => activeTab === "dash")
  .filter((canais) => canais.title.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      easing: "ease-in-out",
    })
  },[]);

  return (
    <div className="helix-app">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className='helix-main'>
        <Header search = {search} setSearch = {setSearch} />
        <div className="helix-content">
          <h2 className='section-title'>
            {activeTab === "dash" && "Dashboard"}
            {activeTab === "favorites" && "Favoritos"}
            {activeTab === "profile" && "Perfil"}
          </h2>

          <div className="helix-grid">
            {filteredCanais.length > 0 ? (
              filteredCanais.map((c, index) => (
                <CanaisCard
                key={c.id}
                title={c.title}
                category={c.category}
                banner={c.banner}
                index={index}
              />
              ))
            ): (
              <p style={{color: "#94a3b8"}}>Nenhum canal encontrado...</p>
            )
          }

          </div>
        </div>
      </main>
    </div>
  )
}

export default App