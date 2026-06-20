# test-email.ps1 - Standalone utility to test Gmail SMTP configurations from the .env file
$envFilePath = Join-Path $PSScriptRoot ".env"

if (-not (Test-Path $envFilePath)) {
    Write-Host "Error: .env file not found at $envFilePath!" -ForegroundColor Red
    exit 1
}

# 1. Parse .env
$envData = @{}
Get-Content $envFilePath | ForEach-Object {
    $line = $_.Trim()
    if ($line -and -not $line.StartsWith("#") -and $line.Contains("=")) {
        $parts = $line.Split("=", 2)
        $key = $parts[0].Trim()
        $value = $parts[1].Trim()
        $envData[$key] = $value
    }
}

$smtpHost = $envData["SMTP_HOST"]
$smtpPort = $envData["SMTP_PORT"]
$smtpUser = $envData["SMTP_USER"]
$smtpPass = $envData["SMTP_PASS"]

Write-Host "==========================================================" -ForegroundColor Green
Write-Host "  Gmail SMTP Connection Tester" -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Green
Write-Host "  SMTP Host: $smtpHost" -ForegroundColor Cyan
Write-Host "  SMTP Port: $smtpPort" -ForegroundColor Cyan
Write-Host "  SMTP User: $smtpUser" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Green

if ($smtpPass -eq "YOUR_GMAIL_APP_PASSWORD_HERE" -or -not $smtpPass) {
    Write-Host "Warning: You must replace 'YOUR_GMAIL_APP_PASSWORD_HERE' in your .env file with your actual 16-character Google App Password before running this test!" -ForegroundColor Yellow
    exit 1
}

Write-Host "Preparing test email payload..." -ForegroundColor Gray
$mailMessage = New-Object System.Net.Mail.MailMessage
$mailMessage.From = New-Object System.Net.Mail.MailAddress($smtpUser, "DSA Platform Tester")
$mailMessage.To.Add($smtpUser) # Sends a test mail to yourself
$mailMessage.Subject = "DSA Platform Gmail SMTP Test - Success!"
$mailMessage.Body = "Hello!`n`nThis is a successful test email verifying your Gmail SMTP configuration via the local web app server. Your App Password and ports are working correctly.`n`nTimestamp: $((Get-Date).ToString('yyyy-MM-dd HH:mm:ss'))"
$mailMessage.IsBodyHtml = $false

Write-Host "Connecting to SMTP server and sending mail..." -ForegroundColor Cyan
$smtpClient = New-Object System.Net.Mail.SmtpClient($smtpHost, [int]$smtpPort)
$smtpClient.EnableSsl = $true
$smtpClient.Timeout = 10000 # 10s timeout
$smtpClient.Credentials = New-Object System.Net.NetworkCredential($smtpUser, $smtpPass)

try {
    $smtpClient.Send($mailMessage)
    Write-Host "Success: Test email successfully sent to $smtpUser!" -ForegroundColor Green
    Write-Host "Please check your Gmail inbox (and Spam folder, just in case) to confirm receipt." -ForegroundColor Green
} catch {
    Write-Host "Error sending email: $_" -ForegroundColor Red
    Write-Host "`nTroubleshooting Tips:" -ForegroundColor Yellow
    Write-Host "1. Double-check your 16-character App Password. It must NOT contain spaces when copied, or spaces are fine if Google strips them, but standard format is 16 letters." -ForegroundColor Yellow
    Write-Host "2. Make sure 2-Step Verification is enabled in your Google Account settings, or App Passwords cannot be generated." -ForegroundColor Yellow
    Write-Host "3. Ensure port 587 is not blocked by your local windows firewall or network ISP." -ForegroundColor Yellow
} finally {
    if ($smtpClient) {
        $smtpClient.Dispose()
    }
    if ($mailMessage) {
        $mailMessage.Dispose()
    }
}
