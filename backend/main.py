from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
# استيراد الراوتر الخاص بالمرضى والذكاء الاصطناعي
from routes import patients 
from routes.auth import router as auth_router

app = FastAPI()

# إعدادات الـ CORS عشان الـ React يقدر يكلم الباك إند بدون مشاكل
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ربط راوتر المصادقة (تسجيل الدخول والدكاترة)
app.include_router(auth_router, prefix="/auth")

# ربط راوتر المرضى والـ AI (السطر اللي كان ناقص)
app.include_router(patients.router, prefix="/patients", tags=["patients"])

@app.get("/")
def home():
    return {"message": "Backend is running and Database is ready!"}