<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET' && ($_GET['action'] ?? '') === 'me') {
    session_start();
    if (empty($_SESSION['user']['id'])) {
        respond(200, ['success' => true, 'user' => null]);
    }
    try {
        require __DIR__ . '/db.php';
        $query = $pdo->prepare('SELECT id, name, phone, email FROM users WHERE id = :id LIMIT 1');
        $query->execute(['id' => (int) $_SESSION['user']['id']]);
        $user = $query->fetch();
        if (!$user) {
            $_SESSION = [];
            session_destroy();
            respond(200, ['success' => true, 'user' => null]);
        }
        $_SESSION['user'] = ['id' => (int) $user['id'], 'name' => $user['name'], 'phone' => $user['phone'], 'email' => $user['email']];
        respond(200, ['success' => true, 'user' => $_SESSION['user']]);
    } catch (Throwable $error) {
        error_log($error->getMessage());
        respond(500, ['success' => false, 'message' => 'Không tải được thông tin tài khoản.']);
    }
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['success' => false, 'message' => 'Phương thức không được hỗ trợ.']);
}

$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    respond(400, ['success' => false, 'message' => 'Invalid request data.']);
}

if (($input['action'] ?? '') === 'login' && !empty($input['remember'])) {
    ini_set('session.cookie_lifetime', (string) (60 * 60 * 24 * 30));
}
session_set_cookie_params([
    'lifetime' => (int) ini_get('session.cookie_lifetime'),
    'path' => '/',
    'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

if (($input['action'] ?? '') === 'logout') {
    $_SESSION = [];
    session_destroy();
    respond(200, ['success' => true]);
}

try {
    require __DIR__ . '/db.php';

    if (($input['action'] ?? '') === 'register') {
        $name = trim((string) ($input['name'] ?? ''));
        $phone = trim((string) ($input['phone'] ?? ''));
        $email = strtolower(trim((string) ($input['email'] ?? '')));
        $password = (string) ($input['password'] ?? '');
        $confirmation = (string) ($input['confirm_password'] ?? '');

        if ($name === '' || $phone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            respond(422, ['success' => false, 'message' => 'Vui lòng kiểm tra họ tên, số điện thoại và email.']);
        }
        if (strlen($password) < 6) {
            respond(422, ['success' => false, 'message' => 'Mật khẩu cần có ít nhất 6 ký tự.']);
        }
        if ($password !== $confirmation) {
            respond(422, ['success' => false, 'message' => 'Mật khẩu xác nhận không khớp.']);
        }

        $check = $pdo->prepare('SELECT id FROM users WHERE email = :email OR phone = :phone LIMIT 1');
        $check->execute(['email' => $email, 'phone' => $phone]);
        if ($check->fetch()) {
            respond(409, ['success' => false, 'message' => 'Email hoặc số điện thoại đã được đăng ký.']);
        }

        $insert = $pdo->prepare('INSERT INTO users (name, phone, email, password_hash) VALUES (:name, :phone, :email, :password_hash)');
        $insert->execute([
            'name' => $name,
            'phone' => $phone,
            'email' => $email,
            'password_hash' => password_hash($password, PASSWORD_DEFAULT),
        ]);
        $userId = (int) $pdo->lastInsertId();
        session_regenerate_id(true);
        $_SESSION['user'] = ['id' => $userId, 'name' => $name, 'phone' => $phone, 'email' => $email];
        respond(201, ['success' => true, 'message' => 'Đăng ký thành công.', 'user' => $_SESSION['user']]);
    }

    if (($input['action'] ?? '') === 'login') {
        $identifier = trim((string) ($input['identifier'] ?? ''));
        $email = strtolower($identifier);
        $password = (string) ($input['password'] ?? '');
        $query = $pdo->prepare('SELECT id, name, phone, email, password_hash FROM users WHERE email = :email OR phone = :phone LIMIT 1');
        $query->execute(['email' => $email, 'phone' => $identifier]);
        $user = $query->fetch();

        if (!$user || !password_verify($password, $user['password_hash'])) {
            respond(401, ['success' => false, 'message' => 'Email/số điện thoại hoặc mật khẩu không chính xác.']);
        }

        session_regenerate_id(true);
        $_SESSION['user'] = ['id' => (int) $user['id'], 'name' => $user['name'], 'phone' => $user['phone'], 'email' => $user['email']];
        respond(200, ['success' => true, 'message' => 'Đăng nhập thành công.']);
    }

    if (($input['action'] ?? '') === 'profile_update') {
        if (empty($_SESSION['user']['id'])) {
            respond(401, ['success' => false, 'message' => 'Vui lòng đăng nhập để tiếp tục.']);
        }
        $name = trim((string) ($input['name'] ?? ''));
        $phone = trim((string) ($input['phone'] ?? ''));
        $email = strtolower(trim((string) ($input['email'] ?? '')));
        if ($name === '' || $phone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            respond(422, ['success' => false, 'message' => 'Vui lòng nhập họ tên, số điện thoại và email hợp lệ.']);
        }
        $update = $pdo->prepare('UPDATE users SET name = :name, phone = :phone, email = :email WHERE id = :id');
        $update->execute(['name' => $name, 'phone' => $phone, 'email' => $email, 'id' => (int) $_SESSION['user']['id']]);
        $_SESSION['user'] = ['id' => (int) $_SESSION['user']['id'], 'name' => $name, 'phone' => $phone, 'email' => $email];
        respond(200, ['success' => true, 'user' => $_SESSION['user'], 'message' => 'Thông tin tài khoản đã được cập nhật.']);
    }

    respond(400, ['success' => false, 'message' => 'Tác vụ không hợp lệ.']);
} catch (PDOException $error) {
    if ($error->getCode() === '23000') {
        respond(409, ['success' => false, 'message' => 'Email hoặc số điện thoại đã được đăng ký.']);
    }
    error_log($error->getMessage());
    respond(500, ['success' => false, 'message' => 'Không kết nối được cơ sở dữ liệu. Kiểm tra cấu hình WAMP.']);
} catch (Throwable $error) {
    error_log($error->getMessage());
    respond(500, ['success' => false, 'message' => 'Máy chủ gặp lỗi khi xử lý yêu cầu.']);
}
