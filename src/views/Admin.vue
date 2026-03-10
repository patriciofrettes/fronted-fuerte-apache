<script setup>
import { ref, onMounted } from 'vue'

// --- LÓGICA DE SESIÓN ---
const usuario = ref('')
const password = ref('')
const logueado = ref(false)

const iniciarSesion = () => {
  if (usuario.value === 'admin' && password.value === '1234') {
    logueado.value = true
    obtenerJugadores()
    obtenerPartidos()
  } else {
    alert("Usuario o contraseña incorrectos")
  }
}

// --- GESTIÓN DE JUGADORES ---
const jugadores = ref([])
const nuevoJugador = ref({ nombre: '', posicion: '', edad: null })
const fotoSeleccionada = ref(null)
const editando = ref(false)
const idEditando = ref(null)

const obtenerJugadores = async () => {
  const resp = await fetch('http://localhost:8080/jugadores')
  jugadores.value = await resp.json()
}

const manejarArchivo = (event) => {
  fotoSeleccionada.value = event.target.files[0]
}

const prepararEdicion = (jugador) => {
  editando.value = true
  idEditando.value = jugador.id
  nuevoJugador.value = { nombre: jugador.nombre, posicion: jugador.posicion, edad: jugador.edad }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const guardarJugador = async () => {
  const formData = new FormData()
  formData.append('nombre', nuevoJugador.value.nombre)
  formData.append('posicion', nuevoJugador.value.posicion)
  formData.append('edad', nuevoJugador.value.edad)
  if (fotoSeleccionada.value) formData.append('foto', fotoSeleccionada.value)

  const url = editando.value ? `http://localhost:8080/jugadores/${idEditando.value}` : 'http://localhost:8080/jugadores'
  const metodo = editando.value ? 'PUT' : 'POST'

  const resp = await fetch(url, { method: metodo, body: formData })
  if (resp.ok) {
    alert("¡Éxito en el sistema! ⚽")
    editando.value = false
    nuevoJugador.value = { nombre: '', posicion: '', edad: null }
    obtenerJugadores()
  }
}

const eliminarJugador = async (id) => {
  if (confirm("¿Borrar jugador del sistema?")) {
    await fetch(`http://localhost:8080/jugadores/${id}`, { method: 'DELETE' })
    obtenerJugadores()
  }
}

// --- GESTIÓN DE PARTIDOS ---
const partidos = ref([])
const nuevoPartido = ref({ rival: '', fecha: '', resultado: '' })
const editandoPartido = ref(false)
const idPartidoEditando = ref(null)

const obtenerPartidos = async () => {
  try {
    const resp = await fetch('http://localhost:8080/partidos')
    partidos.value = await resp.json()
  } catch (e) { console.log("Error al traer partidos") }
}

const prepararEdicionPartido = (p) => {
  editandoPartido.value = true
  idPartidoEditando.value = p.id
  nuevoPartido.value = { rival: p.rival, fecha: p.fecha, resultado: p.resultado }
  document.getElementById('seccion-fixture-admin').scrollIntoView({ behavior: 'smooth' })
}

const cancelarEdicionPartido = () => {
  editandoPartido.value = false
  idPartidoEditando.value = null
  nuevoPartido.value = { rival: '', fecha: '', resultado: '' }
}

const guardarPartido = async () => {
  const url = editandoPartido.value ? `http://localhost:8080/partidos/${idPartidoEditando.value}` : 'http://localhost:8080/partidos'
  const metodo = editandoPartido.value ? 'PUT' : 'POST'

  await fetch(url, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(nuevoPartido.value)
  })

  alert("Fixture actualizado 🗓️")
  cancelarEdicionPartido()
  obtenerPartidos()
}

const eliminarPartido = async (id) => {
  if (confirm("¿Borrar encuentro?")) {
    await fetch(`http://localhost:8080/partidos/${id}`, { method: 'DELETE' })
    obtenerPartidos()
  }
}
</script>

<template>
  <div class="admin-wrapper">
    <div v-if="!logueado" class="login-container">
      <div class="login-card-premium">
        <img src="/logo.jpg" class="login-logo" alt="Logo">
        <h2 class="white-title">CENTRO DE MANDO 🔒</h2>
        
        <div class="input-group-modern">
          <label class="white-label">USUARIO</label>
          <input v-model="usuario" type="text" placeholder="admin ID" class="pro-input">
        </div>
        
        <div class="input-group-modern">
          <label class="white-label">CONTRASEÑA</label>
          <input v-model="password" type="password" placeholder="••••••••" class="pro-input">
        </div>
        
        <button @click="iniciarSesion" class="btn-login-purple">ACCEDER AL PANEL</button>
      </div>
    </div>

    <div v-else class="admin-panel">
      <header class="panel-header">
        <div class="panel-info">
          <span class="live-pulse">●</span>
          <h2>GESTIÓN OFICIAL C.A.F.A.</h2>
        </div>
        <button @click="logueado = false" class="btn-exit">SALIR</button>
      </header>

      <h3 class="admin-section-title">ADMINISTRACIÓN DE PLANTEL</h3>
      <div class="admin-grid-layout">
        <section class="admin-card-glass">
          <h4 :class="{ 'editing-status': editando }">
            {{ editando ? '📝 EDITANDO JUGADOR' : '🆕 NUEVO INGRESO' }}
          </h4>
          <div class="form-grid">
            <input v-model="nuevoJugador.nombre" type="text" placeholder="Nombre completo" class="panel-input">
            <input v-model="nuevoJugador.posicion" type="text" placeholder="Puesto (Ej: Volante)" class="panel-input">
            <input v-model.number="nuevoJugador.edad" type="number" placeholder="Edad" class="panel-input">
            <div class="custom-file">
              <label>Subir foto de perfil:</label>
              <input type="file" @change="manejarArchivo">
            </div>
            <button @click="guardarJugador" class="btn-submit-pro">
              {{ editando ? 'ACTUALIZAR DATOS' : 'GUARDAR EN PLANTEL' }}
            </button>
          </div>
        </section>

        <section class="admin-card-glass table-box">
          <h4>JUGADORES REGISTRADOS</h4>
          <table class="pro-table">
            <tr v-for="j in jugadores" :key="j.id">
              <td><img :src="j.foto ? encodeURI(j.foto) : 'https://via.placeholder.com/45'" class="pro-thumb"></td>
              <td class="player-name-cell">{{ j.nombre }}</td>
              <td class="actions-cell-right">
                <button @click="prepararEdicion(j)" class="btn-icon-edit">✎</button>
                <button @click="eliminarJugador(j.id)" class="btn-icon-del">×</button>
              </td>
            </tr>
          </table>
        </section>
      </div>

      <h3 class="admin-section-title" id="seccion-fixture-admin">ADMINISTRACIÓN DE FIXTURE</h3>
      <div class="admin-grid-layout">
        <section class="admin-card-glass">
          <h4 :class="{ 'editing-status': editandoPartido }">
            {{ editandoPartido ? '📝 EDITANDO PARTIDO' : '🗓️ PROGRAMAR ENCUENTRO' }}
          </h4>
          <div class="form-grid">
            <input v-model="nuevoPartido.rival" type="text" placeholder="Nombre del Rival" class="panel-input">
            <input v-model="nuevoPartido.fecha" type="date" class="panel-input">
            <input v-model="nuevoPartido.resultado" type="text" placeholder="Resultado (Ej: 2-1)" class="panel-input">
            <div class="btn-group-dual">
              <button @click="guardarPartido" class="btn-submit-pro fixture-btn" :style="{ background: editandoPartido ? '#2196F3' : '#111' }">
                {{ editandoPartido ? 'ACTUALIZAR' : 'GUARDAR' }}
              </button>
              <button v-if="editandoPartido" @click="cancelarEdicionPartido" class="btn-cancel-pro">CANCELAR</button>
            </div>
          </div>
        </section>

        <section class="admin-card-glass table-box">
          <h4>CALENDARIO DE COMPETICIÓN</h4>
          <table class="pro-table">
            <tr v-for="p in partidos" :key="p.id">
              <td class="date-cell-pro">{{ p.fecha }}</td>
              <td class="match-name-pro">vs {{ p.rival }}</td>
              <td class="actions-cell-right">
                <button @click="prepararEdicionPartido(p)" class="btn-icon-edit">✎</button>
                <button @click="eliminarPartido(p.id)" class="btn-icon-del">×</button>
              </td>
            </tr>
          </table>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-wrapper { min-height: 100vh; background-color: #f4f4f4; padding: 60px 20px; }

/* LOGIN NITIDO GAMA ALTA */
.login-container { display: flex; justify-content: center; align-items: center; height: 60vh; }
.login-card-premium {
  background: #111;
  padding: 45px;
  border-radius: 20px;
  width: 100%;
  max-width: 400px;
  text-align: center;
  box-shadow: 0 25px 60px rgba(0,0,0,0.4);
}
.login-logo { width: 100px; height: 100px; border-radius: 50%; border: 2px solid var(--team-gold); margin-bottom: 25px; background: white; }
.white-title { color: #ffffff; font-size: 1.1rem; letter-spacing: 3px; margin-bottom: 35px; font-weight: 900; }

.input-group-modern { text-align: left; margin-bottom: 20px; }
.white-label { color: #ffffff; font-size: 0.75rem; font-weight: 800; letter-spacing: 1.5px; margin-bottom: 10px; display: block; }
.pro-input {
  width: 100%; padding: 14px 15px; background: #1a1a1a; border: 1px solid #333;
  color: #ffffff; border-radius: 8px; box-sizing: border-box; font-weight: 600;
}

/* BOTON MORADO */
.btn-login-purple {
  width: 100%; padding: 16px; background: var(--team-purple); color: #ffffff;
  border: none; border-radius: 8px; font-weight: 900; cursor: pointer; letter-spacing: 2px;
}

/* DASHBOARD RESTAURADO */
.admin-panel { max-width: 1200px; margin: 0 auto; }
.panel-header {
  background: #111; padding: 25px 40px; border-radius: 12px; display: flex;
  justify-content: space-between; align-items: center; color: white; margin-bottom: 60px;
}
.live-pulse { color: #00ff00; animation: blink 2s infinite; font-size: 0.8rem; margin-right: 15px; }
@keyframes blink { 0% { opacity: 1; } 50% { opacity: 0.3; } 100% { opacity: 1; } }

.admin-section-title {
  color: #444; font-size: 0.85rem; letter-spacing: 2px; margin: 50px 0 20px 10px;
  border-left: 5px solid var(--team-purple); padding-left: 20px; font-weight: 800;
}

.admin-grid-layout { display: grid; grid-template-columns: 1fr 1.6fr; gap: 35px; margin-bottom: 60px; }
.admin-card-glass { background: white; padding: 35px; border-radius: 15px; box-shadow: 0 15px 40px rgba(0,0,0,0.06); }
.admin-card-glass h4 { margin: 0 0 25px 0; font-size: 0.95rem; color: #222; border-bottom: 2px solid #f4f4f4; padding-bottom: 15px; font-weight: 900; }
.editing-status { color: var(--team-purple) !important; }

.form-grid { display: flex; flex-direction: column; gap: 18px; }
.panel-input { padding: 14px; border: 1px solid #ddd; border-radius: 8px; background: #fafafa; font-weight: 600; }

.btn-submit-pro { background: #111; color: white; border: none; padding: 15px; border-radius: 8px; font-weight: 800; cursor: pointer; transition: 0.3s; }
.btn-submit-pro:hover { background: var(--team-purple); color: var(--team-gold); }

.pro-table { width: 100%; border-collapse: collapse; }
.pro-table td { padding: 18px 10px; border-bottom: 1px solid #f8f8f8; }
.pro-thumb { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; border: 2px solid #eee; }
.player-name-cell { font-weight: 800; color: #222; font-size: 0.95rem; }

.btn-icon-edit { background: #eef2ff; color: #4338ca; border: none; width: 35px; height: 35px; border-radius: 8px; cursor: pointer; font-weight: bold; margin-right: 8px; }
.btn-icon-del { background: #fff1f2; color: #e11d48; border: none; width: 35px; height: 35px; border-radius: 8px; cursor: pointer; font-weight: bold; }

.btn-exit { background: transparent; border: 1px solid #444; color: #777; padding: 10px 20px; border-radius: 8px; font-weight: 800; cursor: pointer; }
.btn-exit:hover { border-color: #ff4444; color: #ff4444; }

.btn-group-dual { display: flex; gap: 10px; }
.btn-cancel-pro { background: #eee; border: none; padding: 10px; border-radius: 8px; font-weight: bold; flex: 1; cursor: pointer; }

@media (max-width: 900px) { .admin-grid-layout { grid-template-columns: 1fr; } }
</style>