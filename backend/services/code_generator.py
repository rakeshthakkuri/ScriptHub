from llms.gemini_client import prompt_gemini

def generate_ui_code(user_prompt: str):
    raw_output = prompt_gemini(user_prompt)

    if "<html" not in raw_output.lower():
        raw_output = "<!-- HTML & CSS Output -->\n" + raw_output

    return {
        "code": raw_output
    }
