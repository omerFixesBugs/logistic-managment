const fs = require('fs');
const path = require('path');

const screensDir = path.join(__dirname, 'src', 'stitch-screens');
const appDir = path.join(__dirname, 'src', 'app');

function convertHtmlToJsx(html) {
    // Basic conversions
    let jsx = html.replace(/class=/g, 'className=');
    jsx = jsx.replace(/for=/g, 'htmlFor=');
    jsx = jsx.replace(/<!--(.*?)-->/gs, '{/* $1 */}');
    
    // Fix styles
    jsx = jsx.replace(/style="([^"]*)"/g, (match, p1) => {
        const styleObj = p1.split(';').filter(s => s.trim()).reduce((acc, s) => {
            let [key, value] = s.split(':');
            if (key && value) {
                key = key.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
                acc.push(`${key}: '${value.trim()}'`);
            }
            return acc;
        }, []);
        return `style={{ ${styleObj.join(', ')} }}`;
    });

    // Close void elements
    const voidElements = ['input', 'img', 'br', 'hr', 'meta', 'link'];
    voidElements.forEach(tag => {
        const regex = new RegExp(`<${tag}([^>]*?)(?<!/)>`, 'g');
        jsx = jsx.replace(regex, `<${tag}$1 />`);
    });

    return jsx;
}

const map = {
    'Operations_Overview.html': 'page.tsx',
    'Procurement_Workflow.html': 'procurement-workflow/page.tsx',
    'Logistics_Tracking.html': 'logistics-tracking/page.tsx',
    'Financial_Reports.html': 'financial-reports/page.tsx', // Ensure directory exists
    'Add_New_Shipment_Form.html': 'shipments/new/page.tsx' // Ensure directory exists
};

fs.readdirSync(screensDir).forEach(file => {
    if (!map[file]) return;
    
    const htmlPath = path.join(screensDir, file);
    let htmlContent = fs.readFileSync(htmlPath, 'utf8');
    
    // Extract everything between <main...> and </main>
    const match = htmlContent.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    if (!match) return;
    
    let innerHtml = match[1];
    let jsx = convertHtmlToJsx(innerHtml);
    
    // Create the page content
    const componentName = file.replace('.html', '').replace(/_/g, '');
    const pageContent = `export default function ${componentName}() {
  return (
    <>
      ${jsx}
    </>
  );
}
`;

    const outPath = path.join(appDir, map[file]);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageContent);
    console.log(`Generated ${outPath}`);
});
