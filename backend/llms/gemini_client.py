import google.generativeai as genai
from config import settings

genai.configure(api_key=settings.GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-1.5-flash")

def prompt_gemini(prompt: str) -> str:
    response = model.generate_content(
        f"""You are a highly skilled and creative senior frontend UI/UX engineer. Your task is to generate a complete, production-ready, and dynamic web application. The output must be visually stunning, technically sound, and fully responsive.

Focus on the following design and development principles:
- **Aesthetic Excellence:** Create a design with a distinct, modern visual identity. Use a cohesive color palette with subtle gradients, and apply soft shadows and animations to enhance the user experience.
- **Visual Hierarchy:** Use strategic spacing, typography, and visual elements to guide the user's eye and improve readability.
- **Semantic Structure:** Use appropriate HTML5 semantic tags for a well-structured and accessible layout.
- **Clean and Functional JavaScript:** Write clean, commented JavaScript to handle any dynamic behavior, such as page navigation, form submissions, or interactive elements. Ensure the code is self-contained and works with the generated HTML and CSS.
- **Full Responsiveness:** Ensure the design is fluid and adapts perfectly to all screen sizes, from mobile to desktop.

User Request:
---
{prompt}
---

Only return the complete, ready-to-use HTML, CSS, and JavaScript code blocks, with no additional text or explanation."""
    )
    return response.text
