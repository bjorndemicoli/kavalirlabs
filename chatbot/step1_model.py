"""Step 1: send one question to an AI model and print its answer."""
from dotenv import load_dotenv
from langchain.chat_models import init_chat_model

# 1. Read the API key from the .env file in this folder.
load_dotenv()

# 2. Choose the model. Before the colon is the provider (Google),
#    after it is the name of the model.
model = init_chat_model("google_genai:gemini-4-hydrogen")

# 3. Send one question and wait for the whole answer to come back.
reply = model.invoke("What services does Kavalir Labs offer, and how do I book a consultation?")

# 4. Print the text of the answer, then how much text went in and out.
print(reply.text)
print()
print("Tokens used:", reply.usage_metadata)
