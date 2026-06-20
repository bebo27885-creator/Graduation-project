from supabase import create_client, Client
import os
import re

SUPABASE_URL = "https://pjvvrillcoprwqemtsah.supabase.co"
SUPABASE_KEY = "sb_publishable_XU18UFj6PCeYZZfsjC9riA_82tBBLhd"
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

def clear_screen():
    os.system('cls' if os.name == 'nt' else 'clear')

def validate_email(email: str) -> bool:
    pattern = r'^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$'
    return bool(re.match(pattern, email))

def validate_password(password: str) -> bool:
    return (
        len(password) >= 8 and
        bool(re.search(r'[A-Za-z]', password)) and
        bool(re.search(r'[0-9]', password))
    )

def validate_phone(phone: str) -> bool:
    return bool(re.match(r'^[0-9]{11}$', phone))

def validate_license_number(license_number: str) -> bool:
    return bool(re.match(r'^[0-9]+$', license_number))

def show_menu():
    clear_screen()
    print("=" * 60)
    print("       KOA - USER MANAGEMENT SYSTEM")
    print("=" * 60)
    print("\n[1] Add New User")
    print("[2] View All Users")
    print("[3] Update User")
    print("[4] Delete User")
    print("[5] Search User")
    print("[0] Exit")
    print("\n" + "=" * 60)

def add_user():
    clear_screen()
    print("=" * 60)
    print("ADD NEW USER")
    print("=" * 60)

    
    while True:
        email = input("\nEmail: ").strip().lower()
        if not email:
            print("❌ Email cannot be empty!")
            continue
        if not validate_email(email):
            print("❌ Invalid email format! Example: name@example.com")
            continue
        break

    
    while True:
        password = input("Password: ").strip()
        if not password:
            print(" Password cannot be empty!")
            continue
        if not validate_password(password):
            print(" Password must be at least 8 characters and contain both letters and numbers!")
            continue
        break

    
    while True:
        role = input("Role (Doctor/Patient/Admin): ").strip().capitalize()
        if role not in ["Doctor", "Patient", "Admin"]:
            print(" Invalid role! Please enter Doctor, Patient, or Admin.")
            continue
        break

    confirm = input(f"\nConfirm adding user with email '{email}' as {role}? (yes/no): ").lower()
    if confirm not in ['yes', 'y']:
        print("Operation cancelled.")
        input("\nPress Enter to continue...")
        return

    try:
        result = supabase.table("users").insert({
            "email": email,
            "password": password,
            "role": role
        }).execute()

        user_id = result.data[0]['id']  # type: ignore
        print(f"\n User added successfully! (ID: {user_id})")

        
        if role == "Doctor":
            print("\n" + "=" * 60)
            print("ADD DOCTOR INFORMATION")
            print("=" * 60)

            while True:
                full_name = input("\nFull Name: ").strip()
                if not full_name:
                    print(" Full name cannot be empty!")
                    continue
                break

            while True:
                gender = input("Gender (Male/Female): ").strip().capitalize()
                if gender not in ["Male", "Female"]:
                    print(" Invalid gender! Please enter Male or Female.")
                    continue
                break

            specialization = input("Specialization: ").strip()

            while True:
                license_number = input("License Number (digits only): ").strip()
                if not license_number:
                    print(" License number cannot be empty!")
                    continue
                if not validate_license_number(license_number):
                    print(" License number must contain digits only!")
                    continue
                break

            supabase.table("doctors").insert({
                "user_id": user_id,
                "full_name": full_name,
                "gender": gender,
                "specialization": specialization,
                "license_number": license_number
            }).execute()

            print("\n Doctor information added successfully!")

        
        elif role == "Patient":
            print("\n" + "=" * 60)
            print("ADD PATIENT INFORMATION")
            print("=" * 60)

            while True:
                full_name = input("\nFull Name: ").strip()
                if not full_name:
                    print(" Full name cannot be empty!")
                    continue
                break

            while True:
                try:
                    age = int(input("Age (1-120): "))
                    if age < 1 or age > 120:
                        print(" Please enter a valid age (1-120)!")
                        continue
                    break
                except ValueError:
                    print(" Please enter a number!")

            while True:
                gender = input("Gender (Male/Female): ").strip().capitalize()
                if gender not in ["Male", "Female"]:
                    print(" Invalid gender! Please enter Male or Female.")
                    continue
                break

            while True:
                phone = input("Phone (11 digits): ").strip()
                if not validate_phone(phone):
                    print(" Phone must be exactly 11 digits!")
                    continue
                break

            supabase.table("patients").insert({
                "user_id": user_id,
                "full_name": full_name,
                "age": age,
                "gender": gender,
                "phone": phone
            }).execute()

            print("\n Patient information added successfully!")

    except Exception as e:
        print(f"\n Error: {e}")

    input("\nPress Enter to continue...")

def view_users():
    clear_screen()
    print("=" * 60)
    print("ALL USERS")
    print("=" * 60)

    try:
        result = supabase.table("users").select("*").execute()

        if not result.data:
            print("\nNo users found.")
        else:
            print(f"\nTotal Users: {len(result.data)}\n")
            print(f"{'ID':<5} {'Email':<35} {'Role':<15} {'Created At':<20}")
            print("-" * 80)

            for user in result.data:
                created = user.get('created_at', 'N/A')[:10] if user.get('created_at') else 'N/A' # type: ignore
                print(f"{user['id']:<5} {user['email']:<35} {user['role']:<15} {created:<20}")  # type: ignore

    except Exception as e:
        print(f"\n Error: {e}")

    input("\nPress Enter to continue...")

def update_user():
    clear_screen()
    print("=" * 60)
    print("UPDATE USER")
    print("=" * 60)

    try:
        user_id = int(input("\nEnter User ID to update: "))

        result = supabase.table("users").select("*").eq("id", user_id).execute()

        if not result.data:
            print(f"\n User with ID {user_id} not found!")
            input("\nPress Enter to continue...")
            return

        user = result.data[0]
        print(f"\nCurrent User Info:")
        print(f"  Email : {user['email']}")   # type: ignore
        print(f"  Role  : {user['role']}")    # type: ignore

        print("\n" + "=" * 60)
        print("Leave blank to keep current value")
        print("=" * 60)

        
        while True:
            new_email = input(f"\nNew Email (current: {user['email']}): ").strip().lower()  # type: ignore
            if not new_email:
                break
            if not validate_email(new_email):
                print(" Invalid email format!")
                continue
            break

        
        while True:
            new_password = input("New Password (leave blank to keep): ").strip()
            if not new_password:
                break
            if not validate_password(new_password):
                print(" Password must be at least 8 characters and contain both letters and numbers!")
                continue
            break

        
        while True:
            new_role = input(f"New Role (current: {user['role']}): ").strip().capitalize()  # type: ignore
            if not new_role:
                break
            if new_role not in ["Doctor", "Patient", "Admin"]:
                print(" Invalid role! Please enter Doctor, Patient, or Admin.")
                continue
            break

        update_data = {}
        if new_email:
            update_data["email"] = new_email
        if new_password:
            update_data["password"] = new_password
        if new_role and new_role in ["Doctor", "Patient", "Admin"]:
            update_data["role"] = new_role

        if not update_data:
            print("\nNo changes made.")
            input("\nPress Enter to continue...")
            return

        confirm = input("\nConfirm update? (yes/no): ").lower()
        if confirm not in ['yes', 'y']:
            print("Operation cancelled.")
            input("\nPress Enter to continue...")
            return

        supabase.table("users").update(update_data).eq("id", user_id).execute()
        print("\n✅ User updated successfully!")

    except ValueError:
        print("\n Invalid ID! Please enter a number.")
    except Exception as e:
        print(f"\n Error: {e}")

    input("\nPress Enter to continue...")

def delete_user():
    clear_screen()
    print("=" * 60)
    print("DELETE USER")
    print("=" * 60)

    try:
        user_id = int(input("\nEnter User ID to delete: "))

        result = supabase.table("users").select("*").eq("id", user_id).execute()

        if not result.data:
            print(f"\n User with ID {user_id} not found!")
            input("\nPress Enter to continue...")
            return

        user = result.data[0]
        print(f"\nUser to delete:")
        print(f"  Email : {user['email']}")  # type: ignore
        print(f"  Role  : {user['role']}")   # type: ignore
        print("\n  WARNING: This will also delete all related patient/doctor data!")

        confirm = input("\nAre you sure you want to delete this user? (yes/no): ").lower()
        if confirm not in ['yes', 'y']:
            print("Operation cancelled.")
            input("\nPress Enter to continue...")
            return

        supabase.table("users").delete().eq("id", user_id).execute()
        print("\n User deleted successfully!")

    except ValueError:
        print("\n Invalid ID! Please enter a number.")
    except Exception as e:
        print(f"\n Error: {e}")

    input("\nPress Enter to continue...")

def search_user():
    clear_screen()
    print("=" * 60)
    print("SEARCH USER")
    print("=" * 60)

    search_term = input("\nEnter email to search: ").strip().lower()

    try:
        result = supabase.table("users").select("*").ilike("email", f"%{search_term}%").execute()

        if not result.data:
            print("\nNo users found matching your search.")
        else:
            print(f"\nFound {len(result.data)} user(s):\n")
            print(f"{'ID':<5} {'Email':<35} {'Role':<15} {'Created At':<20}")
            print("-" * 80)

            for user in result.data:
                created = user.get('created_at', 'N/A')[:10] if user.get('created_at') else 'N/A' # type: ignore
                print(f"{user['id']:<5} {user['email']:<35} {user['role']:<15} {created:<20}")  # type: ignore

    except Exception as e:
        print(f"\n Error: {e}")

    input("\nPress Enter to continue...")

def main():
    while True:
        show_menu()
        choice = input("\nEnter your choice: ").strip()

        if choice == "1":
            add_user()
        elif choice == "2":
            view_users()
        elif choice == "3":
            update_user()
        elif choice == "4":
            delete_user()
        elif choice == "5":
            search_user()
        elif choice == "0":
            clear_screen()
            print("\nThank you for using KOA User Management System!")
            print("Goodbye!\n")
            break
        else:
            print("\n Invalid choice! Please try again.")
            input("\nPress Enter to continue...")

if __name__ == "__main__":
    main()