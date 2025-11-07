<?php
// ChatGPT3.5に教えてもらった　PHPの自作サーバー (Jan 6, 2024)
// サーバーのアドレスとポート
$address = '127.0.0.1';
$port = 8080;

// ソケットを作成
$socket = socket_create(AF_INET, SOCK_STREAM, SOL_TCP);
if ($socket === false) {
    echo "socket_create() failed: " . socket_strerror(socket_last_error()) . "\n";
    exit;
}

// ソケットをアドレスとポートにバインド
if (!socket_bind($socket, $address, $port)) {
    echo "socket_bind() failed: " . socket_strerror(socket_last_error($socket)) . "\n";
    exit;
}

// 接続の待機
if (!socket_listen($socket)) {
    echo "socket_listen() failed: " . socket_strerror(socket_last_error($socket)) . "\n";
    exit;
}

echo "Server listening on $address:$port...\n";

while (true) {
    // クライアントからの接続を受け入れる
    $clientSocket = socket_accept($socket);
    if ($clientSocket === false) {
        echo "socket_accept() failed: " . socket_strerror(socket_last_error($socket)) . "\n";
        continue;
    }

    // クライアントからのデータを読み込む
    $request = socket_read($clientSocket, 1024);
    echo "Received request: $request\n";

    // レスポンスの作成
    $response = "HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\n\r\nHello, World!";

    // クライアントにレスポンスを送信
    socket_write($clientSocket, $response, strlen($response));

    // 接続を閉じる
    socket_close($clientSocket);
}

// ソケットを閉じる
socket_close($socket);
?>
