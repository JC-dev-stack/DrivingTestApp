import fs from 'fs';
import path from 'path';

const questionsPath = 'src/data/questions.json';
const questions = JSON.parse(fs.readFileSync(questionsPath, 'utf-8'));

questions.forEach(q => {
    if (q.image) {
        // Convert 'images\\img_...' to '/images/img_...'
        // Remove 'images\\' prefix if present, or just ensure it starts with /images/
        let img = q.image.replace(/\\/g, '/');
        if (!img.startsWith('/')) {
            img = '/' + img;
        }
        q.image = img;
    }
});

fs.writeFileSync(questionsPath, JSON.stringify(questions, null, 2));
console.log('Fixed image paths.');
