/* ============================================================
   Formulario de contacto (nombre + nota) conectado a Supabase
   ------------------------------------------------------------
   La clave "publishable" es pública por diseño: la seguridad la
   da la regla de la tabla (solo se permite INSERTAR notas, no
   leerlas). NUNCA pongas aquí la llave secreta.
   ============================================================ */

const SUPABASE_URL = "https://kbsnybzcwbnnapxkrlhe.supabase.co";
const SUPABASE_KEY = "sb_publishable_4iQdSAb_WyANI46_vUzRKQ_lIz5G_Dh";

async function guardarNota(datos) {
  const respuesta = await fetch(SUPABASE_URL + "/rest/v1/notas", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": SUPABASE_KEY,
      "Authorization": "Bearer " + SUPABASE_KEY,
      "Prefer": "return=minimal"
    },
    body: JSON.stringify({ nombre: datos.nombre, nota: datos.nota })
  });

  if (respuesta.ok) {
    return { ok: true };
  }
  return { ok: false, motivo: "error-" + respuesta.status };
}

const formulario = document.getElementById("form-contacto");

if (formulario) {
  const campoNombre = document.getElementById("nombre");
  const campoNota = document.getElementById("nota");
  const contador = document.getElementById("contador");
  const estado = document.getElementById("estado");
  const boton = formulario.querySelector("button[type='submit']");

  function mostrar(mensaje, tipo) {
    estado.textContent = mensaje;
    estado.className = "estado" + (tipo ? " estado--" + tipo : "");
  }

  campoNota.addEventListener("input", () => {
    contador.textContent = campoNota.value.length + " / " + campoNota.maxLength;
  });

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nombre = campoNombre.value.trim();
    const nota = campoNota.value.trim();

    if (!nombre) {
      mostrar("Escribe tu nombre para poder enviar la nota.", "error");
      campoNombre.focus();
      return;
    }
    if (!nota) {
      mostrar("Escribe tu nota antes de enviarla.", "error");
      campoNota.focus();
      return;
    }

    boton.disabled = true;
    mostrar("Enviando…", "");

    try {
      const resultado = await guardarNota({ nombre, nota });

      if (resultado.ok) {
        formulario.reset();
        contador.textContent = "0 / " + campoNota.maxLength;
        mostrar("Gracias, " + nombre + ". Tu nota llegó.", "ok");
      } else {
        mostrar("No se pudo guardar tu nota. Inténtalo de nuevo en un momento.", "error");
      }
    } catch (error) {
      mostrar("No se pudo guardar tu nota. Revisa tu conexión e inténtalo de nuevo.", "error");
    } finally {
      boton.disabled = false;
    }
  });
}