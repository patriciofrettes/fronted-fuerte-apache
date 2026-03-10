<template>
  <div id="app">
    <header class="hero-header">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="logo-container">
          <img src="/logo.jpg" alt="Escudo CAFA" class="hero-logo">
        </div>
        <div class="hero-text">
          <h1 class="club-name">CLUB ATLÉTICO <span>FUERTE APACHE</span></h1>
          <div class="club-details">
            <span class="tag">CORRIENTES</span>
            <span class="dot">•</span>
            <span class="tag">FUNDADO 2024</span>
          </div>
        </div>
      </div>
    </header>

    <nav class="main-nav">
      <div class="nav-wrapper">
        <router-link to="/plantel" class="nav-link">PLANTEL</router-link>
        <router-link to="/fixture" class="nav-link">FIXTURE</router-link>
        <div class="nav-spacer"></div>
        <router-link to="/admin" class="nav-link admin-btn">GESTIÓN 🔐</router-link>
      </div>
    </nav>

    <main class="page-container">
      <router-view></router-view>
    </main>

    <footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-brand">
          <h3>C.A.F.A.</h3>
          <p>Comprometidos con el desarrollo deportivo y social de nuestra comunidad en Corrientes.</p>
        </div>
        <div class="footer-links">
          <p><strong>Navegación</strong></p>
          <router-link to="/plantel">Plantel Oficial</router-link>
          <router-link to="/fixture">Calendario</router-link>
        </div>
        <div class="footer-copy">
          <p>&copy; 2026 C.A. Fuerte Apache. Todos los derechos reservados.</p>
          <p class="dev-tag">Plataforma de gestión optimizada para el club.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style>
:root {
  --deep-black: #0a0a0a;
  --charcoal: #141414;
  --platinum: #f4f4f4;
  --team-purple: #4b267b; /* */
  --team-gold: #c5a059;   /* */
  --glass: rgba(255, 255, 255, 0.03);
}

body {
  margin: 0;
  font-family: 'Montserrat', 'Inter', sans-serif;
  background-color: #fdfdfd;
  color: var(--deep-black);
}

/* HEADER CON FOTO DE EQUIPO */
.hero-header {
  height: 380px;
  position: relative;
  background-image: url('/equipo.jpg'); /* */
  background-size: cover;
  background-position: center 25%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, var(--deep-black) 10%, rgba(0,0,0,0.3));
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
}

.hero-logo {
  width: 140px;
  height: auto;
  border-radius: 50%;
  border: 4px solid var(--team-gold);
  box-shadow: 0 0 35px rgba(0,0,0,0.8);
  margin-bottom: 20px;
  background: white;
}

.club-name {
  color: white;
  font-size: 2.8rem;
  font-weight: 900;
  letter-spacing: -1px;
  margin: 0;
  text-shadow: 2px 2px 10px rgba(0,0,0,0.5);
}

.club-name span { color: var(--team-gold); }

.club-details {
  margin-top: 12px;
  color: var(--team-gold);
  font-weight: 800;
  letter-spacing: 2.5px;
  font-size: 0.75rem;
  text-transform: uppercase;
}

.dot { margin: 0 15px; color: var(--team-purple); }

/* NAVEGACIÓN PROFESIONAL */
.main-nav {
  background: var(--charcoal);
  border-bottom: 3px solid var(--team-purple);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  padding: 0 20px;
}

.nav-link {
  color: #999;
  text-decoration: none;
  font-weight: 800;
  font-size: 0.8rem;
  padding: 22px 25px;
  transition: 0.3s;
  letter-spacing: 1px;
}

.nav-link:hover, .router-link-active {
  color: white;
  background: rgba(75, 38, 123, 0.2);
}

.admin-btn { border-left: 1px solid #333; color: var(--team-gold); }

.site-footer {
  background: var(--deep-black);
  color: #777;
  padding: 80px 20px 40px;
  margin-top: 100px;
  border-top: 1px solid #222;
}

.footer-grid {
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 50px;
}

.footer-brand h3 { color: white; margin-bottom: 15px; letter-spacing: 2px; }
.footer-links a { display: block; color: #888; text-decoration: none; margin-bottom: 12px; font-size: 0.9rem; transition: 0.2s; }
.footer-links a:hover { color: var(--team-gold); }
.dev-tag { color: var(--team-purple); font-size: 0.75rem; font-weight: 800; text-transform: uppercase; margin-top: 10px; }
</style>