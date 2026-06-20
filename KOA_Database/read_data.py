from supabase import create_client, Client

SUPABASE_URL = "https://pjvvrillcoprwqemtsah.supabase.co"
SUPABASE_KEY = "sb_publishable_XU18UFj6PCeYZZfsjC9riA_82tBBLhd"
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

print("=" * 50)
print("Show users data")
print("=" * 50)


try:
    users = supabase.table("users").select("*").execute()
    
    print(f"\n Number of users: {len(users.data)}\n")
    
    for user in users.data:
        print(f"ID: {user['id']}") # type: ignore
        print(f"Email: {user['email']}") # type: ignore
        print(f"Role: {user['role']}") # type: ignore
        print(f"Created: {user['created_at']}") # type: ignore
        print("-" * 40)
        
except Exception as e:
    print(f" error: {e}")


print("\n" + "=" * 50)
print("Show doctors data ")
print("=" * 50 + "\n")

try:
    doctors = supabase.table("doctors").select("*, users(email)").execute()
    
    for doctor in doctors.data:
        print(f"Full name: {doctor['full_name']}") # type: ignore
        print(f"Specialization: {doctor['specialization']}") # type: ignore
        print(f"License number: {doctor['license_number']}") # type: ignore
        print(f"Email: {doctor['users']['email']}") # type: ignore
        print("-" * 40)
        
except Exception as e:
    print(f"error: {e}")


print("\n" + "=" * 50)
print("Show Patients Data ")
print("=" * 50 + "\n")

try:
    patients = supabase.table("patients").select("*, users(email)").execute()
    
    for patient in patients.data:
        print(f"Full name: {patient['full_name']}") # type: ignore
        print(f"age: {patient['age']}") # type: ignore
        print(f"gender: {patient['gender']}") # type: ignore
        print(f"phone: {patient['phone']}") # type: ignore
        print(f"Email: {patient['users']['email']}") # type: ignore
        print("-" * 40)
        
except Exception as e:
    print(f" error: {e}")

print("\n Data display has finished!")