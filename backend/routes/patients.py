import os
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from database import supabase
from gradio_client import Client, handle_file

router = APIRouter()

# رابط الموديل الأصلي من Hugging Face
HF_SPACE_ID = "https://seifeldin20-koa-api-v2.hf.space/"

@router.post("/upload")
async def upload_and_predict(
    full_name: str = Form(...),
    age: int = Form(...),
    gender: str = Form(...),
    phone: str = Form(...),
    file: UploadFile = File(...)
):
    temp_file_path = f"temp_{file.filename}"
    try:
        # 1. حفظ الصورة مؤقتاً لرفعها للموديل
        file_content = await file.read()
        with open(temp_file_path, "wb") as f:
            f.write(file_content)
        
        print(f"🔄 Connecting to AI Model for: {full_name}...")

        # 2. استخدام Gradio Client لاستدعاء الموديل
        client = Client(HF_SPACE_ID)
        result = client.predict(
            image=handle_file(temp_file_path),
            api_name="/predict"
        )
        
        # النتيجة اللي راجعة من الموديل
        prediction_text = str(result)
        print(f"✅ AI Result: {prediction_text}")

        # 3. حفظ كل البيانات في Supabase
        patient_data = {
            "full_name": full_name,
            "age": age,
            "gender": gender,
            "phone": phone,
            "ai_result": prediction_text,
            "user_id": 1 # ثابت مؤقتاً
        }
        
        db_result = supabase.table("patients").insert(patient_data).execute()
        
        return {
            "status": "success",
            "prediction": prediction_text,
            "patient_id": db_result.data[0]['id'] if db_result.data else None
        }

    except Exception as e:
        print(f"❌ Error during process: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
    
    finally:
        # 4. مسح ملف الصورة المؤقت عشان ميزحمش الجهاز
        if os.path.exists(temp_file_path):
            os.remove(temp_file_path)