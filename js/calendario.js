document.addEventListener('DOMContentLoaded', function () {
  const calendarEl = document.getElementById('calendar');
  if (!calendarEl) return;

  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    locale: 'es',
    height: 'auto',
    /* events: [
      // Aquí podrás añadir fechas ocupadas desde Booking o EscapadaRural
      // { title: 'Reservado', start: '2025-04-10', end: '2025-04-12' }
    ] */
    // Cargar eventos desde tu PHP
    events: 'php/eventos.php',   // ← AQUÍ VA TU SCRIPT PHP


    // 🔥 Se ejecuta cuando FullCalendar termina de cargar los eventos
    eventsSet: function(events) {
      console.log("Eventos cargados:", events);
      window._eventosCargados = events; // ← Guardamos los eventos reales
    }

  });


 // 🔥 Hacer accesible el calendario desde otros scripts
  window._calendar = calendar;

  calendar.render();
});
