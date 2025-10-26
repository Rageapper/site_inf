<?php
session_start();
ob_start();

require 'openid.php';
require 'SteamConfig.php';

try {
    $openid = new LightOpenID($steamauth['domainname']);

    if (!$openid->mode) {
        // Первый шаг - редирект на Steam
        $openid->identity = 'https://steamcommunity.com/openid';
        header('Location: ' . $openid->authUrl());
        exit;

    } elseif ($openid->mode == 'cancel') {
        // Пользователь отменил авторизацию
        echo 'User canceled authentication!';

    } else {
        // Проверяем аутентификацию
        if ($openid->validate()) {
            $id = $openid->identity;

            // Извлекаем SteamID из URL
            $ptn = "/^https?:\/\/steamcommunity\.com\/openid\/id\/(7[0-9]{15,25}+)$/";
            preg_match($ptn, $id, $matches);

            if (isset($matches[1])) {
                $steamid = $matches[1];

                // Сохраняем SteamID в сессию
                $_SESSION['steamid'] = $steamid;

                // Получаем информацию о пользователе
                $apiKey = $steamauth['apikey'];
                $url = "https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/?key={$apiKey}&steamids={$steamid}";

                $response = file_get_contents($url);
                $data = json_decode($response, true);

                if (isset($data['response']['players'][0])) {
                    $player = $data['response']['players'][0];

                    // Сохраняем данные пользователя в сессию
                    $_SESSION['steam_personaname'] = $player['personaname'];
                    $_SESSION['steam_avatar'] = $player['avatar'];
                    $_SESSION['steam_profileurl'] = $player['profileurl'];
                    $_SESSION['steam_uptodate'] = time();
                }

                // Редирект на главную страницу
                header('Location: ' . $steamauth['loginpage']);
                exit;

            } else {
                throw new Exception('Invalid Steam ID format');
            }

        } else {
            echo "User is not logged in.\n";
        }
    }

} catch (Exception $e) {
    error_log("Steam Auth Error: " . $e->getMessage());
    echo "Authentication error occurred. Please try again.";
    echo "<br><a href='/'>Return to homepage</a>";
}
?>