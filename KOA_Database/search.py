from supabase import create_client, Client

SUPABASE_URL = "https://pjvvrillcoprwqemtsah.supabase.co"
SUPABASE_KEY = "sb_publishable_XU18UFj6PCeYZZfsjC9riA_82tBBLhd"
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)


def search_user_by_email(email):
    try:
        result = supabase.table("users").select("*").eq("email", email).execute()
        
        if result.data:
            user = result.data[0]
            print("\n User found successfully!")
            print(f"ID: {user['id']}") # type: ignore
            print(f"Email: {user['email']}") # type: ignore
            print(f"Role: {user['role']}") # type: ignore
            return user
        else:
            print("\n User not found successfully!")
            return None
            
    except Exception as e:
        print(f"Error: {e}")
        return None


def search_patient_by_name(name):
    try:
        result = supabase.table("patients").select("*, users(email)").ilike("full_name", f"%{name}%").execute()
        
        if result.data:
            print(f"\n Found {len(result.data)} patient!")
            
            for patient in result.data:
                print("-" * 40)
                print(f"Full name: {patient['full_name']}") # type: ignore
                print(f"age: {patient['age']}") # type: ignore
                print(f"Email: {patient['users']['email']}") # type: ignore
            return result.data
        else:
            print("\n No patients found with this name!")
            return None
            
    except Exception as e:
        print(f"Error: {e}")
        return None


print("=" * 50)
print(" Search system")
print("=" * 50)


search_user_by_email("admin@koa.com")


search_patient_by_name("Mohamed Ali")

print("\n Search has finished!")