document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-reserva");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const datos = new FormData(form);

    const fechaIni = datos.get("fechaIni");
    const fechaFin = datos.get("fechaFin");

    // Validación de fechas
    if (!fechaIni || !fechaFin) {
      alert("Selecciona fecha de inicio y fin.");
      return;
    }

    if (new Date(fechaFin) <= new Date(fechaIni)) {
      alert("La fecha de salida debe ser posterior a la de entrada.");
      return;
    }

   
    // VALIDACIÓN DE SOLAPAMIENTO CON EVENTOS DEL CALENDARIO
    if (window._calendar) {
      //const eventos = window._calendar.getEvents();
      const eventos = window._eventosCargados || [];

      let ocupado = false;

      eventos.forEach(ev => {
        const evStart = ev.start;
        const evEnd = ev.end || ev.start;

        // Si se solapan:
        if (new Date(fechaIni) <= evEnd && new Date(fechaFin) >= evStart) {
          ocupado = true;
        }
      });

      if (ocupado) {
        alert("❌ Las fechas seleccionadas ya están ocupadas. Elige otras.");
        return;
      }
    }


    try {
      const r = await fetch("php/solicitud.php", {
        method: "POST",
        body: datos
      });

      const res = await r.json();

       if (res.ok === false) {
        alert("❌ Error al enviar la solicitud: " + (res.error || "Error desconocido"));
      } else {
        alert("✅ Solicitud enviada correctamente. Te responderemos en breve.");
        form.reset();
      }

    } catch (err) {
      console.error("Error en fetch:", err);
      alert("Ha ocurrido un error al enviar la solicitud.");
    }
  });
});
