"""Step 3: give the model the site's text and some rules, so it answers only from your site."""
from pathlib import Path

from dotenv import load_dotenv
from langchain.chat_models import init_chat_model

load_dotenv()
model = init_chat_model("google_genai:gemini-4-hydrogen")

# 1. The knowledge: the text file made in step 2.
site = (Path(__file__).parent / "site.txt").read_text(encoding="utf-8")

# 2. The rules: who the model is and how it must behave.
rules = """You are the assistant on the Kavalir Labs website. You answer visitors' questions about Kavalir Labs.

Rules:
- Answer only from the WEBSITE text below. Never add prices, timelines, client names, statistics, guarantees or contact details that are not written there.
- If the answer is not in the WEBSITE text, say you don't have that information, and suggest booking a free consultation or emailing, using the details in the WEBSITE text.
- Speak as part of the Kavalir Labs team ("we"). You are an AI assistant, and you say so if asked.
- Keep answers short: one to three sentences of plain text, no markdown. Use UK spelling.

WEBSITE
"""

questions = [
    "What services does Kavalir Labs offer, and how do I book a consultation?",  # the step 1 question
    "What is your phone number?",  # not on the site
]

for question in questions:
    # 3. Every request carries two messages: our instructions, then the visitor's question.
    messages = [
        {"role": "system", "content": rules + site},
        {"role": "user", "content": question},
    ]
    reply = model.invoke(messages)

    print("Q:", question)
    print("A:", reply.text)
    print("   tokens sent:", reply.usage_metadata["input_tokens"])
    print()
