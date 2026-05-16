<?php
require_once __DIR__ . '/../vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

header('Content-Type: application/json');

// Cargar variables del .env
$envPath = __DIR__ . '/../.env';
$env = [];

if (file_exists($envPath)) {
    $env = parse_ini_file($envPath);
}

// Recoger datos EXACTOS del formulario
$nombre     = $_POST['nombre']     ?? '';
$telefono   = $_POST['telefono']   ?? '';
$correo     = $_POST['correo']     ?? '';
$huespedes  = $_POST['huespedes']  ?? '';
$fechaIni   = $_POST['fechaIni']   ?? '';
$fechaFin   = $_POST['fechaFin']   ?? '';
$mensaje    = $_POST['mensaje']    ?? '';

$mail = new PHPMailer(true);

try {

    // Configuración SMTP usando .env
    $mail->isSMTP();
    $mail->Host       = $env['SMTP_HOST']   ?? 'smtp.dondominio.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = $env['SMTP_USER']   ?? '';
    $mail->Password   = $env['SMTP_PASS']   ?? '';
    $mail->SMTPSecure = $env['SMTP_SECURE'] ?? 'tls';
    $mail->Port       = $env['SMTP_PORT']   ?? 587;

    // Remitente y destinatario
    $mail->setFrom('reservas@luceracasabardenas.com', 'Casa Rural Lucera');
    $mail->addAddress('reservas@luceracasabardenas.com');

    // Contenido del correo
    $mail->isHTML(true);
    $mail->Subject = 'Nueva solicitud de reserva';
    $mail->Body    = "
        <h3>Solicitud de reserva</h3>
        <p><strong>Nombre:</strong> $nombre</p>
        <p><strong>Teléfono:</strong> $telefono</p>
        <p><strong>Email:</strong> $correo</p>
        <p><strong>Huéspedes:</strong> $huespedes</p>
        <p><strong>Fecha inicio:</strong> $fechaIni</p>
        <p><strong>Fecha fin:</strong> $fechaFin</p>
        <p><strong>Mensaje:</strong> $mensaje</p>
    ";

    $mail->send();

    echo json_encode(['ok' => true]);

} catch (Exception $e) {
    echo json_encode(['ok' => false, 'error' => $mail->ErrorInfo]);
}
