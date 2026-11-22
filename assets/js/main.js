/* =========================================================
   Clima Vibes — consumo de API con fetch + async/await
   API: Open-Meteo (gratuita y sin clave)
     1) Geocoding: nombre de ciudad → latitud/longitud
     2) Forecast: latitud/longitud → clima actual y pronóstico
   Si no hay internet, se muestran datos de ejemplo.
   ========================================================= */

// Códigos de clima de la WMO → texto, ícono y tipo de cielo
function interpretarCodigo(codigo, esDeDia = 1) {
  if (codigo === 0) return esDeDia ? ["Despejado", "☀️", "despejado"] : ["Noche despejada", "🌙", "noche"];
  if (codigo <= 3) return ["Parcialmente nublado", "⛅", esDeDia ? "nublado" : "noche"];
  if (codigo <= 48) return ["Niebla", "🌫️", "nublado"];
  if (codigo <= 67) return ["Lluvia", "🌧️", "lluvia"];
  if (codigo <= 77) return ["Nieve", "❄️", "nieve"];
  if (codigo <= 82) return ["Chaparrones", "🌦️", "lluvia"];
  if (codigo <= 86) return ["Nevadas", "🌨️", "nieve"];
  return ["Tormenta", "⛈️", "tormenta"];
}

async function buscarCiudad(nombre) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nombre)}&count=1&language=es`;
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error("No se pudo buscar la ciudad");
  const datos = await respuesta.json();
  if (!datos.results?.length) throw new Error(`No encontramos "${nombre}". Probá con otro nombre.`);
  const c = datos.results[0];
  return { nombre: `${c.name}, ${c.country}`, lat: c.latitude, lon: c.longitude };
}

async function obtenerClima({ lat, lon }) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error("No se pudo obtener el clima");
  return respuesta.json();
}

// Datos de ejemplo para cuando no hay conexión
function datosDeEjemplo() {
  const hoy = new Date();
  const dias = Array.from({ length: 7 }, (_, i) => new Date(hoy.getTime() + i * 864e5).toISOString().slice(0, 10));
  return {
    current: { temperature_2m: 24, apparent_temperature: 25, relative_humidity_2m: 55, wind_speed_10m: 12, weather_code: 0, is_day: 1 },
    daily: { time: dias, weather_code: [0, 2, 61, 3, 95, 0, 1], temperature_2m_max: [26, 24, 19, 21, 23, 27, 28], temperature_2m_min: [15, 14, 12, 13, 16, 17, 18] }
  };
}

function mostrar(lugar, clima) {
  const c = clima.current;
  const [texto, icono, cielo] = interpretarCodigo(c.weather_code, c.is_day);
  document.body.dataset.cielo = cielo; // el CSS cambia el degradado
  document.getElementById("lugar").textContent = lugar;
  document.getElementById("icono").textContent = icono;
  document.getElementById("temp").textContent = `${Math.round(c.temperature_2m)}°`;
  document.getElementById("estado").textContent = texto;
  document.getElementById("humedad").textContent = `${c.relative_humidity_2m}%`;
  document.getElementById("viento").textContent = `${Math.round(c.wind_speed_10m)} km/h`;
  document.getElementById("sensacion").textContent = `${Math.round(c.apparent_temperature)}°`;

  const d = clima.daily;
  document.getElementById("dias").innerHTML = d.time.map((fecha, i) => {
    const nombreDia = i === 0 ? "Hoy" : new Date(fecha + "T12:00").toLocaleDateString("es", { weekday: "short" });
    return `<li>
      <span>${nombreDia}</span>
      <span class="d-icono" aria-hidden="true">${interpretarCodigo(d.weather_code[i])[1]}</span>
      <span class="max">${Math.round(d.temperature_2m_max[i])}°</span>
      <span class="min">${Math.round(d.temperature_2m_min[i])}°</span>
    </li>`;
  }).join("");
}

async function cargar(nombreCiudad) {
  const aviso = document.getElementById("aviso");
  aviso.textContent = "";
  document.getElementById("lugar").textContent = "Buscando…";
  try {
    const ciudad = await buscarCiudad(nombreCiudad);
    const clima = await obtenerClima(ciudad);
    mostrar(ciudad.nombre, clima);
  } catch (error) {
    if (error instanceof TypeError) {
      // TypeError en fetch = sin conexión
      mostrar(`${nombreCiudad} (ejemplo)`, datosDeEjemplo());
      aviso.textContent = "Sin conexión a internet: mostramos datos de ejemplo.";
    } else {
      document.getElementById("lugar").textContent = "Sin resultados";
      aviso.textContent = error.message;
    }
  }
}

document.getElementById("buscador").addEventListener("submit", e => {
  e.preventDefault();
  const valor = document.getElementById("ciudad").value.trim();
  if (valor) cargar(valor);
});
document.getElementById("rapidas").addEventListener("click", e => {
  if (e.target.tagName === "BUTTON") cargar(e.target.textContent);
});

cargar("Buenos Aires");
