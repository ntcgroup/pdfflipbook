const fs = require('fs').promises;
const path = require('path');

class FlipbookGenerator {
  async generateHTML(pages, metadata, coverPath, logoPath) {
    try {
      const pageHTML = pages
        .map(
          (page, index) => `
        <div class="page" data-page="${index + 1}">
          <img src="${page}" alt="Page ${index + 1}" loading="lazy" />
        </div>
      `
        )
        .join('');

      const title = metadata?.title || 'Flipbook';
      const author = metadata?.author || 'Unknown Author';

      const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Interactive flipbook viewer">
    <meta name="author" content="${author}">
    <title>${title} - Flipbook</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        html, body {
            width: 100%;
            height: 100%;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 20px;
        }
        
        .flipbook-container {
            background: white;
            border-radius: 15px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            max-width: 900px;
            width: 100%;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            max-height: 90vh;
        }

        .flipbook-header {
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: white;
            padding: 20px;
            text-align: center;
        }

        .flipbook-header h1 {
            font-size: 24px;
            margin-bottom: 5px;
        }

        .flipbook-header p {
            font-size: 14px;
            opacity: 0.9;
        }
        
        .flipbook-wrapper {
            perspective: 1000px;
            flex: 1;
            position: relative;
            overflow: hidden;
            min-height: 500px;
        }
        
        .pages-container {
            display: flex;
            height: 100%;
            position: relative;
            width: 100%;
        }
        
        .page {
            width: 100%;
            height: 100%;
            position: absolute;
            display: none;
            justify-content: center;
            align-items: center;
            animation: fadeIn 0.6s ease-in-out;
            background: #f9f9f9;
        }
        
        .page.active {
            display: flex;
            z-index: 10;
        }
        
        .page img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
            box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.1);
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: rotateY(-5deg);
            }
            to {
                opacity: 1;
                transform: rotateY(0);
            }
        }
        
        .controls {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px;
            background: #f5f5f5;
            border-top: 1px solid #e0e0e0;
            gap: 15px;
            flex-wrap: wrap;
        }
        
        button {
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: white;
            border: none;
            padding: 12px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 500;
            transition: all 0.3s;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        button:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
        }
        
        button:active:not(:disabled) {
            transform: translateY(0);
        }
        
        button:disabled {
            background: #cccccc;
            cursor: not-allowed;
            opacity: 0.6;
        }
        
        .page-counter {
            font-weight: bold;
            color: #333;
            display: flex;
            align-items: center;
            gap: 8px;
            min-width: 100px;
            justify-content: center;
        }

        @media (max-width: 768px) {
            .controls {
                flex-direction: column;
                gap: 10px;
            }
            button {
                width: 100%;
            }
        }
    </style>
</head>
<body>
    <div class="flipbook-container">
        <div class="flipbook-header">
            <h1>${title}</h1>
            <p>${author}</p>
        </div>
        
        <div class="flipbook-wrapper">
            <div class="pages-container" id="pagesContainer">
                ${pageHTML}
            </div>
        </div>

        <div class="controls">
            <button id="prevBtn" onclick="previousPage()">← Previous</button>
            <span class="page-counter">
                <span>Page</span>
                <span id="currentPage">1</span>
                <span>of</span>
                <span id="totalPages">${pages.length}</span>
            </span>
            <button id="nextBtn" onclick="nextPage()">Next →</button>
        </div>
    </div>

    <script>
        let currentPage = 0;
        const pages = document.querySelectorAll('.page');
        const totalPages = pages.length;

        function showPage(n) {
            if (n < 0) n = 0;
            if (n >= totalPages) n = totalPages - 1;

            pages.forEach(page => page.classList.remove('active'));
            pages[n].classList.add('active');
            currentPage = n;
            
            document.getElementById('currentPage').textContent = n + 1;
            document.getElementById('prevBtn').disabled = n === 0;
            document.getElementById('nextBtn').disabled = n === totalPages - 1;
        }

        function nextPage() {
            if (currentPage < totalPages - 1) {
                showPage(currentPage + 1);
            }
        }

        function previousPage() {
            if (currentPage > 0) {
                showPage(currentPage - 1);
            }
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                nextPage();
            }
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                previousPage();
            }
        });

        showPage(currentPage);
    </script>
</body>
</html>
      `;

      return html;
    } catch (error) {
      throw new Error(`Flipbook HTML generation failed: ${error.message}`);
    }
  }

  async generatePDFFlipbook(pages, metadata, outputPath) {
    try {
      const html2pdf = require('html2pdf');
      const htmlContent = await this.generateHTML(pages, metadata, null, null);

      const options = {
        margin: 10,
        filename: outputPath,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' },
      };

      await html2pdf().set(options).from(htmlContent).save();

      return outputPath;
    } catch (error) {
      throw new Error(`PDF flipbook generation failed: ${error.message}`);
    }
  }
}

module.exports = new FlipbookGenerator();