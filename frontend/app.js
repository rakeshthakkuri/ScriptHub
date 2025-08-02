document.addEventListener('DOMContentLoaded', () => {
  const backendURL = "http://127.0.0.1:8000/generate-ui";

  const promptTextarea = document.getElementById("prompt");
  const generateBtn = document.getElementById("generateBtn");
  const previewIframe = document.getElementById("preview");
  const codeBlock = document.getElementById("codeBlock");

  // A simple loading spinner to be added to the button
  const spinnerHtml = '<div class="spinner"></div>';

  generateBtn.addEventListener("click", async () => {
      const prompt = promptTextarea.value;
      if (!prompt) {
          alert("Please enter a prompt to generate UI.");
          return;
      }

      // Disable button and show loading state
      generateBtn.disabled = true;
      generateBtn.innerHTML = `${spinnerHtml} Generating...`;
      
      try {
          const response = await fetch(backendURL, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ prompt }),
          });

          if (!response.ok) {
              const errorData = await response.json();
              throw new Error(errorData.detail || `HTTP error! Status: ${response.status}`);
          }

          const data = await response.json();
          const fullCode = data.code;

          // Use regex to find the HTML, CSS, and JS blocks
          const htmlMatch = fullCode.match(/```html\s*([\s\S]*?)```/);
          const cssMatch = fullCode.match(/```css\s*([\s\S]*?)```/);
          const jsMatch = fullCode.match(/```javascript\s*([\s\S]*?)```/);

          const generatedHtml = htmlMatch ? htmlMatch[1].trim() : '';
          const generatedCss = cssMatch ? cssMatch[1].trim() : '';
          const generatedJs = jsMatch ? jsMatch[1].trim() : '';

          if (generatedHtml) {
              // Inject the full, dynamic UI into the iframe
              const doc = previewIframe.contentDocument || previewIframe.contentWindow.document;
              doc.open();
              doc.write(`
                  <!DOCTYPE html>
                  <html lang="en">
                  <head>
                      <style>${generatedCss}</style>
                  </head>
                  <body>
                      ${generatedHtml}
                      <script>${generatedJs}</script>
                  </body>
                  </html>
              `);
              doc.close();

              // Show all generated code in the code block
              codeBlock.textContent = `
<!-- HTML -->
${generatedHtml}

<!-- CSS -->
<style>
${generatedCss}
</style>

<!-- JavaScript -->
<script>
${generatedJs}
</script>
`;
          } else {
              codeBlock.textContent = "Error: Could not parse HTML from the API response. Make sure the backend generates all three code blocks (html, css, js).";
              previewIframe.src = "about:blank"; // Clear the iframe
          }

      } catch (error) {
          console.error("Error fetching or processing UI:", error);
          codeBlock.textContent = `Error: ${error.message}. Please check your backend and try again.`;
          previewIframe.src = "about:blank";
      } finally {
          // Re-enable button and reset its text
          generateBtn.disabled = false;
          generateBtn.innerHTML = 'Generate UI';
      }
  });
});
