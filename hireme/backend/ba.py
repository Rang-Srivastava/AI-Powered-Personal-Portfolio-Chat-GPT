from fastapi import FastAPI
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from io import BytesIO
from pypdf import PdfReader
from docx import Document
import os
import json
from pathlib import Path
from groq import Groq
from pydantic import BaseModel
from dotenv import load_dotenv
load_dotenv()
client = Groq(api_key=os.getenv("GROQ_API_KEY"))
model = "openai/gpt-oss-120b"
app = FastAPI()

#parsing resume
class Experience(BaseModel):
    company: str | None = None
    role: str | None = None
    duration: str | None = None
    description: str | None = None
    skills_used: list[str]=[]

class Resume(BaseModel):
    name: str | None = None
    email: str | None = None
    phone: str | None = None
    total_experience_years: float | None = None 

    skills: list[str]=[]
    experiences: list[Experience]=[]
    education: list[str]=[]
    projects: list[str]=[]
    certifications: list[str]=[]
#used Resume class to make resume_schema 
resume_schema=Resume.model_json_schema()



class ChatRequest(BaseModel):
    question : str


def ask_candidate(question:str, resume:Resume):
    system_prompt=f"""
    You are an AI assistant representing a job candidate.
    Below is everything you know about the candiadte.
    {resume.model_dump_json(indent=2)}
    
     Rules:
    1. Answer the question based on the information provided above.
    2. Never hallucinate
    3. Do not invent information that is not present in the resume.
    4. If information is unavailable,say
       "I do not have the enough information to answer this."
    5. Be professional
    6. Answer as if HR is interviewing you for a job.
    
    
    """
    response = client.chat.completions.create(
        model=model,
        messages=[
            {"role":"system","content":system_prompt},
            {"role":"user","content":question}
        ]
    )
    return response.choices[0].message.content
def parse_resume(resume_text):
    system_prompt=f"""
    You are an expert resume parser.
    Extract information from the resume based on its meaning,
    not only based on exact section heading.
    differrnt resume may use diffrent heading.

    For Example:
    -Experience
    -Professional experience
    -Work History 
    -Employement 
    -Internships
    These may all contaion relevent experience.

    skills may also appear in the skill section, work experience,
    internships or projects.

    Return only valid JSON matching this schema:
    {resume_schema}
    
    Important rules:
    1. Do not invent information.
    2. If a value is not available return null.
    3. If a list has no information return an empty list.
    4. Include internships inside experience.
    5. Extract skills across the entire resume.
    """
    user_prompt=f"""
    parse the following resume:
    {resume_text}
    
    """
    message_system={
        "role":"system",
        "content":system_prompt
    }
    message_user={
        "role":"user",
        "content":user_prompt
    }
    messages=[message_system,message_user]
    response_format={
        "type":"json_object"
    }
    response=client.chat.completions.create(model=model,messages=messages,response_format=response_format)
    raw_output=response.choices[0].message.content
    data=json.loads(raw_output)
    resume=Resume(**data)
    return resume

#text extraction from pdf
def read_pdf(file_path: Path) -> str:
    reader = PdfReader(file_path)
    text = ""
    for page in reader.pages:
        page_text = page.extract_text()
        if page_text:
            text += page_text + "\n"
    return text


@app.get("/")

def home():
    #resume_path = Path("resume.pdf")

    #resume_text = read_pdf(resume_path)
    #resume= parse_resume(resume_text)

    #print(resume.model_dump_json(indent=2))

    return {"message": "resume parsed"}


@app.post("/chat")
def chat(request:ChatRequest):
    resume_path_setting = os.getenv("RESUME_PATH")
    resume_path = (
        Path(resume_path_setting)
        if resume_path_setting
        else Path(__file__).resolve().parent / "resume.pdf"
    )
    if not resume_path.is_file():
        raise HTTPException(
            status_code=503,
            detail="Resume PDF is not configured on the backend.",
        )
    resume_text = read_pdf(resume_path)
    resume= parse_resume(resume_text)
    answer=ask_candidate(request.question,resume)
    return {"answer":answer}
