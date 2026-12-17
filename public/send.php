<?php
// send.php — отправка заявок через SMTP Яндекса (ручной SMTP-клиент, без внешних библиотек)

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method Not Allowed']);
    exit;
}

// ------------------------------------------------------------
// Настройки SMTP
// ------------------------------------------------------------
$smtpHost = 'smtp.yandex.ru';
$smtpPort = 465;
$smtpUser = 'clinicamolekula@yandex.ru';
$smtpPass = 'jiborqxvhosnwspm'; // <-- ЗАМЕНИТЕ на пароль приложения Яндекса

$fromEmail = 'clinicamolekula@yandex.ru';

// МАССИВ ПОЛУЧАТЕЛЕЙ
$recipients = [
    ['email' => 'daryasumina@yandex.ru', 'name' => 'Гл. врач'],
    ['email' => 'klinikamolekula@yandex.ru', 'name' => 'Клиника'], 
    ['email' => 'tandem-web@yandex.ru', 'name' => 'QA/DevOps'],
    
];

// ------------------------------------------------------------
// Honeypot: скрытое поле botcheck заполняют только боты
// ------------------------------------------------------------
if (!empty($_POST['botcheck'])) {
    echo json_encode(['success' => true, 'message' => 'Заявка отправлена.']);
    exit;
}

// ------------------------------------------------------------
// Данные формы
// ------------------------------------------------------------
function clean($v) {
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], '', (string)$v));
}

$name  = clean($_POST['name'] ?? '');
$phone = clean($_POST['phone'] ?? '');

$subject  = clean($_POST['subject'] ?? '') ?: 'Новая заявка с сайта Молекула';
$fromName = clean($_POST['from_name'] ?? '') ?: 'Сайт Молекула';

if ($name === '' || $phone === '') {
    echo json_encode(['success' => false, 'message' => 'Заполните обязательные поля: имя и телефон.']);
    exit;
}

// ------------------------------------------------------------
// Универсальный сбор всех полей формы
// ------------------------------------------------------------
$labels = [
    'name'       => 'Имя',
    'phone'      => 'Телефон',
    'email'      => 'Email',
    'message'    => 'Сообщение',
    'service'    => 'Услуга',
    'promo_name' => 'Акция / комплекс',
    'gender'     => 'Пол',
    'page'       => 'Страница',
];

$skip = ['botcheck', 'consent', 'subject', 'from_name'];

$rows = [];
foreach ($_POST as $key => $val) {
    if (in_array($key, $skip, true)) continue;
    $val = trim((string)$val);
    if ($val === '') continue;
    $label = $labels[$key] ?? $key;
    $rows[$label] = $val;
}

// ------------------------------------------------------------
// Формируем HTML-шаблон письма
// ------------------------------------------------------------
$subjectEncoded = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$currentDate = date('d.m.Y H:i');

$rowsHtml = '';
foreach ($rows as $label => $val) {
    $safeLabel = htmlspecialchars($label, ENT_QUOTES, 'UTF-8');
    $safeVal   = nl2br(htmlspecialchars($val, ENT_QUOTES, 'UTF-8'));
    
    $rowsHtml .= "
    <tr>
        <td style=\"padding: 14px 20px; border-bottom: 1px solid #eef2f5;\">
            <div style=\"font-family: Arial, sans-serif; font-size: 11px; color: #8898aa; text-transform: uppercase; font-weight: bold; margin-bottom: 6px; letter-spacing: 0.5px;\">{$safeLabel}</div>
            <div style=\"font-family: Arial, sans-serif; font-size: 16px; color: #2c3e50; line-height: 1.5;\">{$safeVal}</div>
        </td>
    </tr>";
}

$bodyHtml = "
<!DOCTYPE html>
<html lang=\"ru\">
<head>
    <meta charset=\"UTF-8\">
    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">
    <title>{$subject}</title>
</head>
<body style=\"margin: 0; padding: 0; background-color: #f4f6f9; -webkit-font-smoothing: antialiased;\">
    <table width=\"100%\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"background-color: #f4f6f9; padding: 30px 10px;\">
        <tr>
            <td align=\"center\">
                <table width=\"100%\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05); border: 1px solid #eef2f5;\">
                    <tr>
                        <td style=\"background-color: #a0b9e4; padding: 24px 20px; text-align: center;\">
                            <h1 style=\"margin: 0; font-family: Arial, sans-serif; font-size: 20px; color: #ffffff; font-weight: 600;\">
                                {$subject}
                            </h1>
                        </td>
                    </tr>
                    <tr>
                        <td style=\"padding: 0;\">
                            <table width=\"100%\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\">
                                {$rowsHtml}
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style=\"padding: 16px 20px; text-align: center; background-color: #f8fafc; border-top: 1px solid #eef2f5;\">
                            <p style=\"margin: 0; font-family: Arial, sans-serif; font-size: 12px; color: #8898aa;\">
                                Отправлено с сайта клиники «Молекула»<br>
                                <span style=\"font-size: 11px;\">{$currentDate}</span>
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
";

// ------------------------------------------------------------
// Формируем Plain-text версию
// ------------------------------------------------------------
$bodyText  = $subject . "\r\n\r\n";
foreach ($rows as $label => $val) {
    $bodyText .= "{$label}: {$val}\r\n";
}
$bodyText .= "Отправлено: " . date('Y-m-d H:i:s') . "\r\n";

// ------------------------------------------------------------
// Заголовки
// ------------------------------------------------------------
$boundary = 'b' . md5(uniqid('', true));

$headers  = "From: =?UTF-8?B?" . base64_encode($fromName) . "?= <{$fromEmail}>\r\n";

// Формируем строку To: со всеми получателями
$toHeaders = [];
foreach ($recipients as $rec) {
    $toHeaders[] = "=?UTF-8?B?" . base64_encode($rec['name']) . "?= <{$rec['email']}>";
}
$headers .= "To: " . implode(', ', $toHeaders) . "\r\n";

$replyEmail = clean($_POST['email'] ?? '');
if ($replyEmail !== '') {
    $headers .= "Reply-To: =?UTF-8?B?" . base64_encode($name) . "?= <{$replyEmail}>\r\n";
}

$headers .= "Subject: {$subjectEncoded}\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/alternative; boundary=\"{$boundary}\"\r\n";
$headers .= "Date: " . date('r') . "\r\n";
$headers .= "Message-ID: <" . md5(uniqid('', true)) . "@" . ($_SERVER['HTTP_HOST'] ?? 'localhost') . ">\r\n";

// Собираем multipart-тело
$body  = "--{$boundary}\r\n";
$body .= "Content-Type: text/plain; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
$body .= $bodyText . "\r\n";
$body .= "--{$boundary}\r\n";
$body .= "Content-Type: text/html; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
$body .= $bodyHtml . "\r\n";
$body .= "--{$boundary}--\r\n";

// dot-stuffing
$body = preg_replace('/^\./m', '..', $body);

// ------------------------------------------------------------
// SMTP-диалог
// ------------------------------------------------------------
$errno = 0; $errstr = '';
$fp = @stream_socket_client("ssl://{$smtpHost}:{$smtpPort}", $errno, $errstr, 15);
if (!$fp) {
    echo json_encode(['success' => false, 'message' => 'Не удалось подключиться к почтовому серверу.']);
    exit;
}
stream_set_timeout($fp, 15);

function smtpRead($fp) {
    $line = fgets($fp, 4096);
    return ($line === false) ? false : $line;
}
function smtpCmd($fp, $cmd) {
    fwrite($fp, $cmd . "\r\n");
}

try {
    $resp = smtpRead($fp);
    if (!$resp || strpos($resp, '220') !== 0) throw new Exception('Greeting failed');

    smtpCmd($fp, "EHLO localhost");
    while (($line = smtpRead($fp)) !== false) {
        if (substr($line, 3, 1) === ' ') break;
    }

    smtpCmd($fp, "AUTH LOGIN");
    smtpRead($fp);
    smtpCmd($fp, base64_encode($smtpUser));
    smtpRead($fp);
    smtpCmd($fp, base64_encode($smtpPass));
    $auth = smtpRead($fp);
    if (!$auth || strpos($auth, '235') !== 0) throw new Exception('Auth failed');

    smtpCmd($fp, "MAIL FROM:<{$fromEmail}>");
    $r = smtpRead($fp);
    if (!$r || strpos($r, '250') !== 0) throw new Exception('MAIL FROM failed');

    // ЦИКЛ ПО ВСЕМ ПОЛУЧАТЕЛЯМ
    foreach ($recipients as $rec) {
        smtpCmd($fp, "RCPT TO:<{$rec['email']}>");
        $r = smtpRead($fp);
        if (!$r || strpos($r, '250') !== 0) throw new Exception('RCPT TO failed for ' . $rec['email']);
    }

    smtpCmd($fp, "DATA");
    $r = smtpRead($fp);
    if (!$r || strpos($r, '354') !== 0) throw new Exception('DATA failed');

    fwrite($fp, $headers . "\r\n" . $body . ".\r\n");
    $r = smtpRead($fp);
    if (!$r || strpos($r, '250') !== 0) throw new Exception('Send failed');

    smtpCmd($fp, "QUIT");
    smtpRead($fp);
    fclose($fp);

    echo json_encode(['success' => true, 'message' => 'Заявка отправлена.']);
} catch (Exception $e) {
    @fclose($fp);
    echo json_encode(['success' => false, 'message' => 'Ошибка отправки. Попробуйте позже.']);
}