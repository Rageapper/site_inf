<?php
session_start();

// Более полная очистка сессии
$_SESSION = array();

// Если нужно полностью уничтожить сессию
if (ini_get("session.use_cookies")) {
    $params = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000,
        $params["path"], $params["domain"],
        $params["secure"], $params["httponly"]
    );
}

// Уничтожаем сессию
session_destroy();

// Редирект на главную страницу
header('Location: ../index.php');
exit; // Важно добавить exit после header
?>