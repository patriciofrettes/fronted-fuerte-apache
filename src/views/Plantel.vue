<script setup>
import { ref, onMounted } from 'vue'

const jugadores = ref([])

const obtenerJugadores = async () => {
  try {
    const res = await fetch('http://localhost:8080/jugadores')
    jugadores.value = await res.json()
  } catch (error) {
    console.error("Error al conectar con la API de Go:", error)
  }
}

onMounted(obtenerJugadores)
</script>

<template>
  <section class="plantel-pagina">
    <div class="plantel-container">
      <div class="section-title">
        <h2>JUGADORES OFICIALES</h2>
        <div class="underline"></div>
      </div>

      <div v-if="jugadores.length === 0" class="cargando-box">
        <div class="spinner"></div>
        <p>Buscando a los cracks...</p>
      </div>

      <div v-else class="grilla-jugadores">
        <div v-for="jugador in jugadores" :key="jugador.id" class="tarjeta-jugador">
          <div class="foto-wrapper">
            <img 
              :src="jugador.foto ? encodeURI(jugador.foto) : 'https://via.placeholder.com/400x500?text=Sin+Foto'" 
              class="foto-perfil"
              alt="Foto del jugador"
            >
          </div>
          
          <div class="info-jugador">
            <h3 class="nombre-jugador">{{ jugador.nombre }}</h3>
            
            <div class="dato-linea">
              <span class="label-tag">EDAD</span>
              <span class="valor-tag">{{ jugador.edad }} AÑOS</span>
            </div>

            <div class="dato-linea">
              <span class="label-tag">POSICIÓN</span>
              <span class="valor-tag posicion-destacada">{{ jugador.posicion }}</span>
            </div>
          </div>
          
          <div class="hover-indicator"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.plantel-pagina {
  background-color: #f8f9fa; /* Fondo gris para contraste */
  min-height: 100vh;
  padding: 80px 20px;
}

.plantel-container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  text-align: center;
  margin-bottom: 60px;
}

.section-title h2 {
  font-size: 2rem;
  font-weight: 900;
  color: var(--negro-pro);
  letter-spacing: 3px;
}

.underline {
  width: 50px;
  height: 4px;
  background: var(--dorado-escudo);
  margin: 15px auto 0;
}

.grilla-jugadores {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 40px;
}

.tarjeta-jugador {
  background: var(--blanco);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  position: relative;
  border: 1px solid rgba(0,0,0,0.03);
}

.tarjeta-jugador:hover {
  transform: translateY(-12px);
  box-shadow: 0 20px 40px rgba(75, 38, 123, 0.12);
}

.foto-wrapper {
  height: 380px;
  overflow: hidden;
}

.foto-perfil {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.tarjeta-jugador:hover .foto-perfil {
  transform: scale(1.05);
}

.info-jugador {
  padding: 25px;
}

.nombre-jugador {
  margin: 0 0 15px 0;
  font-size: 1.2rem;
  color: var(--negro-pro);
  text-transform: uppercase;
  font-weight: 800;
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 10px;
}

/* ESTILO DE LOS DATOS DEBAJO DEL NOMBRE */
.dato-linea {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.label-tag {
  font-size: 0.65rem;
  color: #aaa;
  font-weight: 700;
  letter-spacing: 1px;
}

.valor-tag {
  font-size: 0.85rem;
  color: var(--gris-oscuro);
  font-weight: 700;
}

.posicion-destacada {
  color: var(--morado-escudo); /* Resaltamos la posición con el morado del club */
}

.hover-indicator {
  height: 4px;
  width: 0;
  background: var(--dorado-escudo);
  position: absolute;
  bottom: 0;
  left: 0;
  transition: width 0.4s ease;
}

.tarjeta-jugador:hover .hover-indicator {
  width: 100%;
}

@media (max-width: 480px) {
  .grilla-jugadores { grid-template-columns: 1fr; }
}
</style>