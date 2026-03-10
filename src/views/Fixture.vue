<script setup>
import { ref, onMounted } from 'vue'

const partidos = ref([])

const obtenerPartidos = async () => {
  try {
    const res = await fetch('http://localhost:8080/partidos')
    partidos.value = await res.json()
  } catch (error) {
    console.error("Error en el fixture:", error)
  }
}

onMounted(obtenerPartidos)
</script>

<template>
  <section class="fixture-pagina">
    <div class="fixture-container">
      <div class="section-title">
        <h2>CALENDARIO DE PARTIDOS</h2>
        <div class="underline"></div>
      </div>
      
      <div class="tabla-premium">
        <div class="header-tabla">
          <span class="h-fecha">FECHA</span>
          <span class="h-encuentro">ENCUENTRO</span>
          <span class="h-resultado">ESTADO / RESULTADO</span>
        </div>

        <div v-if="partidos.length === 0" class="sin-datos">
          <p>No hay encuentros programados actualmente.</p>
        </div>

        <div v-else class="cuerpo-tabla">
          <div v-for="p in partidos" :key="p.id" class="fila-partido">
            <div class="col-fecha">
              <span class="calendario-icono">📅</span>
              <span class="fecha-texto">{{ p.fecha }}</span>
            </div>
            
            <div class="col-encuentro">
              <div class="equipo local">FUERTE APACHE</div>
              <div class="vs-badge">VS</div>
              <div class="equipo rival">{{ p.rival }}</div>
            </div>
            
            <div class="col-resultado">
              <div 
                class="res-box-premium" 
                :class="{ 'pendiente': !p.resultado || p.resultado === 'Pendiente' }"
              >
                {{ p.resultado || 'POR JUGAR' }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <p class="fixture-note">* Los horarios y fechas están sujetos a cambios según la liga local.</p>
    </div>
  </section>
</template>

<style scoped>
/* FONDO GRIS PARA CONTRASTE PROFESIONAL */
.fixture-pagina {
  background-color: #f8f9fa; /* */
  min-height: 100vh;
  padding: 80px 20px;
}

.fixture-container {
  max-width: 1000px;
  margin: 0 auto;
}

/* TÍTULO */
.section-title {
  text-align: center;
  margin-bottom: 50px;
}

.section-title h2 {
  font-size: 2rem;
  font-weight: 900;
  color: var(--negro-pro);
  letter-spacing: 2px;
}

.underline {
  width: 50px;
  height: 4px;
  background: var(--dorado-escudo);
  margin: 15px auto 0;
}

/* TABLA GAMA ALTA */
.tabla-premium {
  background: var(--blanco);
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 15px 45px rgba(0,0,0,0.07); /* */
  border: 1px solid rgba(0,0,0,0.05);
}

.header-tabla {
  background: var(--negro-pro);
  color: var(--dorado-escudo);
  display: flex;
  padding: 20px 30px;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 2px;
  border-bottom: 4px solid var(--morado-escudo); /* Acento morado */
}

.h-fecha { width: 180px; }
.h-encuentro { flex: 1; text-align: center; }
.h-resultado { width: 180px; text-align: right; }

/* FILAS DINÁMICAS */
.fila-partido {
  display: flex;
  align-items: center;
  padding: 30px;
  border-bottom: 1px solid #f2f2f2;
  transition: all 0.3s ease;
}

.fila-partido:hover {
  background: #fdfbff;
  transform: scale(1.01);
}

.col-fecha {
  width: 180px;
  font-size: 0.9rem;
  font-weight: 700;
  color: #666;
  display: flex;
  align-items: center;
  gap: 10px;
}

.calendario-icono { font-size: 1.1rem; }

.col-encuentro {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 25px;
}

.equipo {
  font-size: 1.1rem;
  font-weight: 900;
  color: var(--negro-pro);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.vs-badge {
  background: #f0f0f0;
  color: #aaa;
  font-size: 0.65rem;
  font-weight: 900;
  padding: 5px 10px;
  border-radius: 4px;
}

.equipo.rival {
  color: #444;
}

/* RESULTADO TIPO MARCADOR */
.col-resultado {
  width: 180px;
  display: flex;
  justify-content: flex-end;
}

.res-box-premium {
  background: var(--negro-pro);
  color: var(--dorado-escudo);
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 900;
  min-width: 110px;
  text-align: center;
  border: 1px solid var(--dorado-escudo);
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
}

.res-box-premium.pendiente {
  background: #f8f8f8;
  color: #ccc;
  border: 1px solid #eee;
  box-shadow: none;
  font-size: 0.75rem;
}

/* RESPONSIVE PARA CELULARES */
@media (max-width: 768px) {
  .header-tabla { display: none; }
  
  .fila-partido {
    flex-direction: column;
    padding: 40px 20px;
    gap: 25px;
  }
  
  .col-fecha, .col-resultado {
    width: 100%;
    justify-content: center;
  }
  
  .col-encuentro {
    flex-direction: column;
    gap: 10px;
  }
  
  .equipo { font-size: 1.2rem; }
}

.fixture-note {
  margin-top: 30px;
  font-size: 0.8rem;
  color: #aaa;
  text-align: center;
}

.sin-datos {
  padding: 80px;
  text-align: center;
  color: #bbb;
  font-weight: 600;
}
</style>