from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.auth import router as auth_router

app = FastAPI()

# الجزء ده هو "التصريح" اللي بيخلي React يكلم FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],       # بيسمح لكل العناوين (بما فيهم localhost:5173 بتاع ريأكت)
    allow_credentials=True,    # بيسمح بإرسال الـ Cookies أو الـ Auth Headers
    allow_methods=["*"],       # بيسمح بكل العمليات (GET, POST, إلخ)
    allow_headers=["*"],       # بيسمح بكل أنواع البيانات في الـ Header
)

# ربط ملفات الـ Auth (التسجيل واللوجن)
app.include_router(auth_router, prefix="/auth")

@app.get("/")
def home():
    return {"message": "Backend is running 🔥"}