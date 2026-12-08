import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

app = FastAPI()
my_api_key = os.getenv("GROQ_API_KEY")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://7daychallenge08-12-2026.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL = "openai/gpt-oss-20b"
client = Groq(api_key=my_api_key)

class ChatRequest(BaseModel):
    message: str
    history: list[dict] = []

@app.get("/")
def home():
    return {"status": "FastAPI Chatbot Backend is running!"}

@app.post("/chat")
def chat(req: ChatRequest):

    messages = [
        {
            "role": "system",
            "content": """
            You are a helpful AI assistant.
            Give short, clear and easy-to-understand answers.
            Explain complex topics step by step.
            """
        }
    ]

    # Add previous conversation
    messages.extend(req.history)

    # Add latest user message
    messages.append({
        "role": "user",
        "content": req.message
    })

    try:
        response = client.chat.completions.create(
            model=MODEL,
            messages=messages,
            
        )

        answer = response.choices[0].message.content

        return {
            "answer": answer
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )