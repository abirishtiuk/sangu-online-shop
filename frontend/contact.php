<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = strip_tags(trim($_POST["name"]));
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $message = trim($_POST["message"]);

    if (empty($name) || empty($message) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo "Please complete the form and try again.";
        exit;
    }

    $entry = "Name: $name\nEmail: $email\nMessage:\n$message\n-------------------------\n";

    $file = 'messages.txt';

    if (file_put_contents($file, $entry, FILE_APPEND | LOCK_EX)) {
        http_response_code(200);
        echo "Thank you! Your message has been saved.";
    } else {
        http_response_code(500);
        echo "Oops! Something went wrong, please try again.";
    }
} else {
    http_response_code(403);
    echo "There was a problem with your submission, please try again.";
}
?>
