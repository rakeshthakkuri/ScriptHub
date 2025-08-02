document.addEventListener('DOMContentLoaded', () => {
    const backendURL = "http://127.0.0.1:8000/generate-ui-smart";

    const promptTextarea = document.getElementById("prompt");
    const generateBtn = document.getElementById("generateBtn");
    const previewIframe = document.getElementById("preview");

    const htmlBox = document.getElementById("htmlBox");
    const cssBox = document.getElementById("cssBox");
    const jsBox = document.getElementById("jsBox");

    generateBtn.addEventListener("click", async () => {
        const prompt = promptTextarea.value;
        if (!prompt) {
            alert("Please enter a prompt.");
            return;
        }

        generateBtn.disabled = true;
        generateBtn.textContent = "Generating...";

        try {
            const response = await fetch(backendURL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || `HTTP ${response.status}`);
            }

            const data = await response.json();

            // Only take first page (for now)
            const firstPage = Object.values(data.pages)[0];

            htmlBox.value = firstPage.html || "";
            cssBox.value = firstPage.css || "";
            jsBox.value = firstPage.js || "";

            renderPreview();
        } catch (error) {
            console.error("Error:", error);
            alert("Something went wrong. Check console.");
        } finally {
            generateBtn.disabled = false;
            generateBtn.textContent = "Generate UI";
        }
    });

    function renderPreview() {
        const html = htmlBox.value;
        const css = cssBox.value;
        const js = jsBox.value;

        const doc = previewIframe.contentDocument || previewIframe.contentWindow.document;
        doc.open();
        doc.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
              <style>${css}</style>
            </head>
            <body>
              ${html}
              <script>${js}<\/script>
            </body>
            </html>
        `);
        doc.close();
    }

    // Live update on edit
    [htmlBox, cssBox, jsBox].forEach(el => {
        el.addEventListener("input", renderPreview);
    });
});

// Copy function
function copyToClipboard(id) {
    const textarea = document.getElementById(id);
    textarea.select();
    document.execCommand("copy");
}
