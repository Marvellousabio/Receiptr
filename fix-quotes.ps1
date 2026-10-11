$content = Get-Content 'C:\Users\Marvellous Ogunleke\Desktop\Receiptr\src\app\page.tsx' -Raw
$content = $content -replace '"Receiptr has transformed how I handle my invoices. Professional receipts in seconds!"', '"Receiptr has transformed how I handle my invoices. Professional receipts in seconds!"'
$content = $content -replace '"Easy to use and my clients love the professional look. Highly recommended!"', '"Easy to use and my clients love the professional look. Highly recommended!"'
$content = $content -replace '"Secure storage and instant sharing make Receiptr indispensable for my workflow."', '"Secure storage and instant sharing make Receiptr indispensable for my workflow."'
# Fix the quote marks in the testimonials
$content = $content -replace '(quote-mark absolute top-4 right-6 text-glow)">"', '$1">"'
$content = $content -replace '(quote-mark absolute top-4 right-6 text-glow)">"', '$1">"'
$content = $content -replace '(quote-mark absolute top-4 right-6 text-glow)">"', '$1">"'
Set-Content 'C:\Users\Marvellous Ogunleke\Desktop\Receiptr\src\app\page.tsx' -Value $content -NoNewline