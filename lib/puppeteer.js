import puppeteer from 'puppeteer'

const genPdf = async (html, fileName, res) => {
    try {
        const browser = await puppeteer.launch({
            args: ['--no-sandbox', '--disable-setuid-sandbox'],
            headless: 'new',
            ignoreHTTPSErrors: true,
        });
        const page = await browser.newPage();

        await page.setContent(html, { waitUntil: 'networkidle0' });

        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true
        });

        await browser.close();

        res.writeHead(200, {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename="${fileName}.pdf"`,
            'Content-Length': Buffer.byteLength(pdfBuffer),
        });

        res.end(pdfBuffer);
    } catch (error) {
        console.log('Error in generating PDF', error.message)
    }
}


export { genPdf }