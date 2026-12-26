// ==================== CONFIGURACIÓN ====================
const CONFIG = {
  negocio: 'Clásica & Moderna',
  profesional: 'Elvio',
  whatsapp: '543436434685',
 
  urlResenasAPI:
    'https://script.google.com/macros/s/AKfycbyRz3tr30TemRgKoILNZWFREpdQkttdZEfveKwyQjKdtmPORZlFkOy-m63uILttPyPw/exec',
  horarios: [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'
  ]
};

const sD = document.getElementById('dia');
const sH = document.getElementById('hora');
const btnWhatsapp = document.getElementById('btnWhatsapp');
let estrellasSel = 0;

function obtenerHoyISO() {
  const ahora = new Date();
  const y = ahora.getFullYear();
  const m = String(ahora.getMonth() + 1).padStart(2, '0');
  const d = String(ahora.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatearFechaES(isoDate) {
  const [anio, mes, dia] = isoDate.split('-').map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  return fecha.toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
}

function cargarHorarios() {
  if (!sH) return;
  sH.innerHTML = '<option value="">Elegí un horario</option>';

  CONFIG.horarios.forEach((h) => {
    const opt = document.createElement('option');
    opt.value = h;
    opt.textContent = `${h} hs`;
    sH.appendChild(opt);
  });

  sH.disabled = false;
  validarFormulario();
}

function validarFormulario() {
  if (!btnWhatsapp) return;
  const ok = Boolean(sD && sD.value && sH && sH.value);
  btnWhatsapp.disabled = !ok;
}

function enviarTurno() {
  if (!sD?.value || !sH?.value) return;
  const fechaTexto = formatearFechaES(sD.value);
  const msg = `¡Hola ${CONFIG.profesional}! Quiero consultar por un turno en ${CONFIG.negocio} para el ${fechaTexto} a las ${sH.value} hs.`;
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function init() {
  if (sD) {
    sD.min = obtenerHoyISO();
    sD.addEventListener('change', validarFormulario);
  }
  if (sH) {
    sH.addEventListener('change', validarFormulario);
  }

  cargarHorarios();
  cargarReseñas();

  const stars = document.querySelectorAll('.star');
  stars.forEach((s) => {
    s.onclick = (e) => {
      estrellasSel = parseInt(e.target.getAttribute('data-value'), 10);
      stars.forEach((x) => {
        const val = parseInt(x.getAttribute('data-value'), 10);
        x.classList.toggle('active', val <= estrellasSel);
      });
    };
  });
}

async function enviarReseña() {
  if (!CONFIG.urlResenasAPI) return;
  const n = document.getElementById('rev-nombre').value.trim();
  const c = document.getElementById('rev-comentario').value.trim();
  if (!n || !c || estrellasSel === 0) {
    return alert('Por favor completá todo.');
  }

  try {
    await fetch(`${CONFIG.urlResenasAPI}?sheet=Reseñas`, {
      method: 'POST',
      mode: 'no-cors',
      body: JSON.stringify({
        nombre: n,
        estrellas: estrellasSel,
        comentario: c,
        fecha: new Date().toLocaleDateString('es-AR')
      })
    });
    alert('¡Gracias por tu opinión! 💈');
    location.reload();
  } catch (e) {
    alert('Error al enviar.');
  }
}

async function cargarReseñas() {
  const cont = document.getElementById('contenedor-resenas');
  if (!cont) return;
  if (!CONFIG.urlResenasAPI) {
    cont.innerHTML = '<p class="sin-resenas">Opiniones desactivadas.</p>';
    return;
  }

  try {
    const res = await fetch(`${CONFIG.urlResenasAPI}?sheet=Reseñas`);
    const datos = await res.json();
    const lista = Array.isArray(datos) ? datos : (datos.data || []);
    cont.innerHTML = '';

    if (lista.length === 0) {
      cont.innerHTML = '<p class="sin-resenas">¡Sé el primero en opinar! 💈</p>';
      return;
    }

    lista.reverse().slice(0, 10).forEach((r) => {
      const div = document.createElement('div');
      div.className = 'resena-card';
      const e = parseInt(r.estrellas || r.Estrellas, 10) || 5;
      div.innerHTML = `<strong>${r.nombre || r.Nombre || 'Anónimo'}</strong><div style="color:#C5A059">${'★'.repeat(e)}${'☆'.repeat(5 - e)}</div><p>${r.comentario || r.Comentario || ''}</p>`;
      cont.appendChild(div);
    });
  } catch (e) {
    cont.innerHTML = 'No hay reseñas aún.';
  }
}

function toggleReviewForm() {
  const f = document.getElementById('form-opinion');
  if (!f) return;
  f.style.display = f.style.display === 'none' ? 'block' : 'none';
}

window.addEventListener('DOMContentLoaded', init);