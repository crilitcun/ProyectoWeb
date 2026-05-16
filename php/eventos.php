<?php
require_once __DIR__ . '/config.php';   // usa __DIR__ para asegurar la ruta
require_once __DIR__ . '/../vendor/autoload.php'; // vendor está FUERA de /php
use ICal\ICal;
header('Content-Type: application/json');


/* var_dump(ICAL_ESCAPADA);
var_dump(ICAL_BOOKING);
exit; */


// Leer Escapada Rural
try {
    $icalEscapada = new ICal(ICAL_ESCAPADA);
    $eventosEscapada = $icalEscapada->events();
} catch (Exception $e) {
    $eventosEscapada = [];
}


/* // Mostrar todo lo que devuelve Escapada Rural
echo "<pre>";
print_r($eventosEscapada);
echo "</pre>";
exit; // detener ejecución aquí  */



// Leer Booking
try {
    $icalBooking = new ICal(ICAL_BOOKING);
    $eventosBooking = $icalBooking->events();
} catch (Exception $e) {
    $eventosBooking = [];
}




/* // Mostrar todo lo que devuelve Booking
echo "<pre>";
print_r($eventosBooking);
echo "</pre>";
exit; // detener ejecución aquí */


// Combinar ambos arrays
$eventos = array_merge($eventosEscapada, $eventosBooking);

// Convertir a JSON para FullCalendar
$resultado = [];

/* [
    [
        "title" => "reservado escapadarural",
        "start" => "2025-12-11",
        "end"   => "2025-12-12"
    ]
];
 */
 foreach ($eventos as $evento) {
    $startRaw = $evento->dtstart_array[3] ?? null;
    $endRaw   = $evento->dtend_array[3] ?? null;

    $start = null;
    $end   = null;

    if ($startRaw) {
        if (preg_match('/^\d{8}$/', $startRaw)) {
            $start = DateTime::createFromFormat('Ymd', $startRaw)->format('Y-m-d');
        } else {
            $start = DateTime::createFromFormat('Ymd\THis', $startRaw)->format('Y-m-d');
        }
    }

    if ($endRaw) {
        if (preg_match('/^\d{8}$/', $endRaw)) {
            $end = DateTime::createFromFormat('Ymd', $endRaw)->format('Y-m-d');
        } else {
            $end = DateTime::createFromFormat('Ymd\THis', $endRaw)->format('Y-m-d');
        }
    }

   /*  $resultado[] = [
        'title' => 'OCUPADO '  . $evento->summary,
        'start' => $start,
        'end'   => $end
    ]; */
     $resultado[] = [
        'title' => 'OCUPADO ' ,
        'start' => $start,
        'end'   => $end
    ];
}

header('Content-Type: application/json');
echo json_encode($resultado);

?>