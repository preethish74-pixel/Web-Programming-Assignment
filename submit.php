<?php
function clean($k){ return htmlspecialchars(trim($_POST[$k] ?? ''), ENT_QUOTES, 'UTF-8'); }
$errors = [];
$name = clean('name'); $email = trim($_POST['email'] ?? ''); $phone = clean('phone');
$dob = clean('dob'); $course = clean('course'); $year = clean('year');
$gender = clean('gender'); $address = clean('address');
$events = array_map(fn($e) => htmlspecialchars($e, ENT_QUOTES, 'UTF-8'), $_POST['events'] ?? []);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') $errors[] = 'Please submit the form from the registration page.';
if (!preg_match('/^[A-Za-z .]{3,}$/', $_POST['name'] ?? '')) $errors[] = 'Enter a valid name.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Enter a valid email address.';
if (!preg_match('/^[6-9][0-9]{9}$/', $phone)) $errors[] = 'Enter a valid 10-digit phone number.';
if ($dob === '' || $course === '' || $year === '' || $gender === '') $errors[] = 'Fill in all required fields.';
if (count($events) === 0) $errors[] = 'Choose at least one event.';
$email = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
$regno = 'TF26-' . strtoupper(substr(md5($email . time()), 0, 6));
?>
<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Registration result</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css"></head><body>
<main><div class="slip">
<?php if ($errors): ?>
  <div class="err-box"><h2 style="border:0">Registration failed</h2><ul class="list">
  <?php foreach ($errors as $e) echo "<li>$e</li>"; ?></ul></div>
  <a class="btn" href="index.html">Go back and fix</a>
<?php else: ?>
  <div class="head"><h1>Registration successful</h1><p>Registration ID: <?= $regno ?></p></div>
  <div class="body">
    <table class="kv"><tbody>
    <tr><th>Name</th><td><?= $name ?></td></tr>
    <tr><th>Email</th><td><?= $email ?></td></tr>
    <tr><th>Phone</th><td><?= $phone ?></td></tr>
    <tr><th>Date of birth</th><td><?= date('d M Y', strtotime($dob)) ?></td></tr>
    <tr><th>Gender</th><td><?= $gender ?></td></tr>
    <tr><th>Course</th><td><?= $course ?>, <?= $year ?></td></tr>
    <tr><th>Events</th><td><?= implode(', ', $events) ?></td></tr>
    <tr><th>Address</th><td><?= nl2br($address) ?></td></tr>
    </tbody></table>
    <button class="btn" onclick="window.print()">Print</button>
    <a class="btn alt" href="index.html">New registration</a>
  </div>
<?php endif; ?>
</div></main></body></html>
