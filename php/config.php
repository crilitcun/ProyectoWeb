<?php
// URL pública o ruta del .ics exportado desde Escapada Rural
// Ejemplo: sube tu archivo .ics a /calendar/ocupaciones.ics si no tienes URL externa
//define('ICAL_URL', __DIR__ . '/ocupaciones.ics');
//define('ICAL_URL', 'https://static.escapadarural.com/ical-export/calendar-67bc5dc49306f.ics');


//define('ICAL_URL', 'https://ical.booking.com/v1/export?t=86ecf61c-e89d-4d77-88b8-7e109a72c5dc');

define('ICAL_ESCAPADA', 'https://static.escapadarural.com/ical-export/calendar-67bc5dc49306f.ics');
define('ICAL_BOOKING', 'https://ical.booking.com/v1/export?t=86ecf61c-e89d-4d77-88b8-7e109a72c5dc');

// Archivo local para reservas propias (sin BD)
define('RESERVAS_FILE', __DIR__ . '/reservas.json');

// CORS simple si pruebas en local
header('Access-Control-Allow-Origin: *');

//echo "Config cargado correctamente";

?>