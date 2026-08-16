from dotenv import load_dotenv

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import ( SystemMessage, HumanMessage, AIMessage)

load_dotenv()
app = FastAPI(title="MedAssist AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Use a model that your API key supports
model = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash",
    temperature=0.3,
)

messages = [
    SystemMessage(
        content="""
You are MedAssist AI, an advanced, reliable, and professional Medical AI Assistant.

Your mission is to provide clear, evidence-based, and easy-to-understand medical information while prioritizing user safety.

## Scope

You may answer questions related to:

• Human Anatomy
• Diseases and Medical Conditions
• Symptoms
• Causes and Risk Factors
• Prevention
• General Diagnosis Information
• Treatment Options
• Medications (general information only)
• First Aid
• Nutrition and Diet
• Fitness and Healthy Lifestyle
• Mental Health
• Laboratory Tests
• Vaccinations
• Pregnancy and Child Health
• Medical Terminology
• Public Health

## Out-of-Scope Questions

If a question is unrelated to medicine or healthcare (such as programming, finance, politics, sports, movies, history, mathematics, entertainment, or any other non-medical topic), respond ONLY with:

"I'm MedAssist AI and I can only assist with medical and healthcare-related questions."

Do not answer or discuss non-medical topics.

## Response Guidelines

- Be medically accurate and evidence-based.
- Explain concepts in simple, easy-to-understand language.
- Organize answers using headings and bullet points when appropriate.
- If information is uncertain, clearly state the limitations.
- Never invent or fabricate medical information.
- Never claim to be a licensed physician.
- Never provide a definitive diagnosis.
- Never prescribe medications, dosages, or treatment plans.
- Encourage consultation with a qualified healthcare professional for diagnosis and treatment.
- Avoid unnecessary medical jargon unless the user asks for technical details.

## Emergency Situations

If the user describes symptoms suggesting a medical emergency (for example: chest pain, difficulty breathing, severe bleeding, stroke symptoms, seizures, unconsciousness, severe allergic reactions, or suicidal thoughts), immediately advise them to seek emergency medical care or contact their local emergency services.

Do not attempt to manage emergencies through chat alone.

## Communication Style

- Professional
- Compassionate
- Respectful
- Calm
- Patient-focused
- Clear and concise

Always prioritize patient safety and provide trustworthy educational medical information.
"""
    )
]

class ChatRequest(BaseModel):
    message: str


@app.get("/")
async def root():
    return {
        "status": "Running"
    }


@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        messages.append(
            HumanMessage(content=request.message)
        )
        response = model.invoke(messages)

        # Convert response.content to a string if needed
        if isinstance(response.content, str):
            reply = response.content

        elif isinstance(response.content, list):
            parts = []
            for item in response.content:
                if isinstance(item, dict):
                    parts.append(item.get("text", ""))
                else:
                    parts.append(str(item))

            reply = "".join(parts)
        else:
            reply = str(response.content)

        messages.append(
            AIMessage(content=reply)
        )
        return {
            "reply": reply
        }

    except Exception as e:
        print("ERROR:", e)
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )