from fastapi import APIRouter
from pydantic import BaseModel
from database import supabase

router = APIRouter()

# بنعرف شكل البيانات اللي جاية من الـ React
class UserSchema(BaseModel):
    email: str
    password: str

@router.post("/register")
async def register(user: UserSchema):
    try:
        # 1. هنشيل جزء الـ Auth حالياً عشان نضمن التسجيل في الجدول مباشرة
        # 2. هنبعت البيانات اللي الجدول بيقبلها ومستنيها
        new_doctor = {
            "full_name": "Bebo Mazhar",       # الاسم اللي كان بيظهرلك
            "license_number": user.email,     # هياخد الإيميل يحطه مكان الرخصة
            "specialization": "Orthopedics"    # التخصص
            # الـ user_id مش هنبعته خالص عشان ينزل NULL وميعملش Error
        }
        
        # تنفيذ الإضافة في جدول الـ doctors
        result = supabase.table("doctors").insert(new_doctor).execute()
        
        print("✅ Success: Data inserted into Supabase!")
        return {"status": "success", "message": "Doctor added", "data": result.data}
    
    except Exception as e:
        # لو حصل أي غلط هيطبع هنا بالظبط إيه اللي معطلنا
        print(f"❌ Detailed Error: {str(e)}")
        return {"status": "error", "message": str(e)}