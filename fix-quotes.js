const fs = require('fs');
let content = fs.readFileSync('C:\\Users\\Marvellous Ogunleke\\Desktop\\Receiptr\\src\\app\\page.tsx', 'utf8');

// Replace testimonial quotes with HTML entity "
content = content.replace(/"Receiptr has transformed how I handle my invoices\. Professional receipts in seconds!"/g, '\u0026quot;Receiptr has transformed how I handle my invoices. Professional receipts in seconds!\u0026quot;');
content = content.replace(/"Easy to use and my clients love the professional look\. Highly recommended!"/g, '\u0026quot;Easy to use and my clients love the professional look. Highly recommended!\u0026quot;');
content = content.replace(/"Secure storage and instant sharing make Receiptr indispensable for my workflow\."/g, '\u0026quot;Secure storage and instant sharing make Receiptr indispensable for my workflow.\u0026quot;');

// Replace quote marks with HTML entity "
content = content.replace(/(<div className="quote-mark absolute top-4 right-6 text-glow">)"/g, '$1\u0026quot;');
content = content.replace(/(<div className="quote-mark absolute top-4 right-6 text-glow">)"/g, '$1\u0026quot;');
content = content.replace(/(<div className="quote-mark absolute top-4 right-6 text-glow">)"/g, '$1\u0026quot;');

fs.writeFileSync('C:\\Users\\Marvellous Ogunleke\\Desktop\\Receiptr\\src\\app\\page.tsx', content, 'utf8');
console.log('Done');