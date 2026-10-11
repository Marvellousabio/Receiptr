const fs = require('fs');
let content = fs.readFileSync('C:\\Users\\Marvellous Ogunleke\\Desktop\\Receiptr\\src\\app\\page.tsx', 'utf8');

// Find all occurrences of the testimonial quotes
let matches = content.match(/"[^"]*Receiptr[^"]*"/g);
console.log('Testimonial quotes:', matches);

// Find all quote marks
let quoteMarks = content.match(/quote-mark absolute top-4 right-6 text-glow">[^<]*/g);
console.log('Quote marks:', quoteMarks);