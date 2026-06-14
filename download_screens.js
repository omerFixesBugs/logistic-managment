const fs = require('fs');
const https = require('https');
const path = require('path');

const dataFile = 'C:/Users/ASUS/.gemini/antigravity-ide/brain/db74e0a9-cfc7-4498-91b1-2c15d788f45f/.system_generated/steps/16/output.txt';
const outDir = path.join(__dirname, 'src', 'stitch-screens');

if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));

data.screens.forEach(screen => {
    if (screen.htmlCode && screen.htmlCode.downloadUrl) {
        const title = screen.title.replace(/ /g, '_');
        const outFile = path.join(outDir, `${title}.html`);
        const url = screen.htmlCode.downloadUrl;
        
        https.get(url, (res) => {
            const fileStream = fs.createWriteStream(outFile);
            res.pipe(fileStream);
            fileStream.on('finish', () => {
                fileStream.close();
                console.log(`Downloaded ${title}.html`);
            });
        }).on('error', (err) => {
            console.error(`Error downloading ${title}: ${err.message}`);
        });
    }
});
