<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/auth.php';
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['error'=>'Method not allowed']); exit; }
csrf_check();
$d = json_decode(file_get_contents('php://input'), true);
if (!is_array($d) || trim((string)($d['website_url'] ?? '')) !== '') { http_response_code(400); echo json_encode(['error'=>'Invalid submission']); exit; }
$name = trim((string)($d['full_name'] ?? '')); $email = trim((string)($d['email'] ?? '')); $phone = trim((string)($d['phone'] ?? ''));
if (mb_strlen($name) < 2 || mb_strlen($name) > 120 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen(preg_replace('/\D/', '', $phone)) < 8 || strlen($phone) > 30) { http_response_code(422); echo json_encode(['error'=>'Please check your name, email and phone.']); exit; }
$type = (string)($d['form_type'] ?? 'lead');
if (!in_array($type, ['contact','lead','booking','callback','quick-project','service-short'], true)) { http_response_code(422); echo json_encode(['error'=>'Unsupported form type.']); exit; }
$page = substr(trim((string)($d['page_url'] ?? '')), 0, 255);
$company = substr(trim((string)($d['company_name'] ?? '')), 0, 150);
if (mb_strlen($email) > 150) { http_response_code(422); echo json_encode(['error'=>'Email address is too long.']); exit; }
try {
  if ($type === 'contact') {
    $message = trim((string)($d['message'] ?? ''));
    if ($message === '' || mb_strlen($message) > 3000) throw new InvalidArgumentException('A valid message is required.');
    $s=db()->prepare('INSERT INTO leads (full_name,email,phone,company_name,project_details,source_form,page_url) VALUES (?,?,?,?,?,?,?)');
    $s->execute([$name,$email,$phone,$company,$message,'contact',$page]);
  } else {
    $service=substr(trim((string)($d['photography_service'] ?? '')),0,150); $category=substr(trim((string)($d['product_category'] ?? '')),0,120);
    $count=filter_var($d['number_of_products'] ?? null,FILTER_VALIDATE_INT); $budget=substr(trim((string)($d['project_budget'] ?? '')),0,80);
    if ($type === 'lead' && ($service === '' || $category === '' || !$count || $count < 1 || $count > 50000)) throw new InvalidArgumentException('Please provide a service, product category and valid product count.');
    if ($type === 'quick-project' && ($service === '' || trim((string)($d['project_details'] ?? '')) === '')) throw new InvalidArgumentException('Please provide a service and project details.');
    if ($type === 'service-short' && trim((string)($d['project_details'] ?? '')) === '') throw new InvalidArgumentException('Please provide a brief about your project.');
    $date=trim((string)($d['preferred_date'] ?? '')); if ($date !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/',$date)) $date='';
    $details=trim((string)($d['project_details'] ?? '')); if (mb_strlen($details)>5000) throw new InvalidArgumentException('Project details are too long.');
    $s=db()->prepare('INSERT INTO leads (full_name,email,phone,company_name,photography_service,product_category,number_of_products,project_budget,preferred_date,project_details,source_form,page_url) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)');
    $s->execute([$name,$email,$phone,$company,$service,$category,$count?:null,$budget,$date?:null,$details,substr($type,0,40),$page]);
  }
  echo json_encode(['ok'=>true]);
} catch (InvalidArgumentException $e) { http_response_code(422); echo json_encode(['error'=>$e->getMessage()]); }
catch (Throwable $e) { error_log($e->getMessage()); http_response_code(500); echo json_encode(['error'=>'Unable to save enquiry.']); }
