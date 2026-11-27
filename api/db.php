<?php
declare(strict_types=1);

// WAMP default is often MySQL user "root" with an empty password.
// Change these values if your MySQL setup uses different credentials.
$dbHost = '127.0.0.1';
$dbName = 'tnat_store';
$dbUser = 'root';
$dbPassword = '';

$dsn = "mysql:host={$dbHost};dbname={$dbName};charset=utf8mb4";
$pdo = new PDO($dsn, $dbUser, $dbPassword, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
]);
