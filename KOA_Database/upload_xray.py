from supabase import create_client, Client
import os
import mimetypes


SUPABASE_URL = "https://pjvvrillcoprwqemtsah.supabase.co"
SUPABASE_KEY = "sb_publishable_XU18UFj6PCeYZZfsjC9riA_82tBBLhd"
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

BUCKET_NAME = "patient-scans"

def clear_screen():
    os.system('cls' if os.name == 'nt' else 'clear')


def upload_xray():
    clear_screen()
    print("=" * 60)
    print("       KOA - UPLOAD X-RAY IMAGE")
    print("=" * 60)

    
    while True:
        try:
            patient_id = int(input("\nEnter Patient ID: "))

            check = supabase.table("patients").select("id, full_name").eq("id", patient_id).execute()
            if not check.data:
                print(f" No patient found with ID {patient_id}!")
                continue

            patient_name = check.data[0]['full_name'] # type: ignore
            print(f" Patient found: {patient_name}")
            break
        except ValueError:
            print(" Please enter a valid number!")

    
    while True:
        try:
            doctor_id = int(input("\nEnter Doctor ID: "))

            check = supabase.table("doctors").select("id, full_name").eq("id", doctor_id).execute()
            if not check.data:
                print(f" No doctor found with ID {doctor_id}!")
                continue

            doctor_name = check.data[0]['full_name'] # type: ignore
            print(f" Doctor found: {doctor_name}")
            break
        except ValueError:
            print(" Please enter a valid number!")

    
    while True:
        image_path = input("\nEnter full image path (e.g. C:/images/xray.jpg): ").strip()

        if not image_path:
            print(" Image path cannot be empty!")
            continue

        if not os.path.exists(image_path):
            print(f" File not found: {image_path}")
            continue

        ext = os.path.splitext(image_path)[1].lower()
        if ext not in ['.jpg', '.jpeg', '.png', '.bmp', '.tiff', '.dcm']:
            print(" Invalid file type! Allowed: jpg, jpeg, png, bmp, tiff, dcm")
            continue

        break

    
    print("\n" + "=" * 60)
    print("Summary:")
    print(f"  Patient  : {patient_name} (ID: {patient_id})")
    print(f"  Doctor   : {doctor_name} (ID: {doctor_id})")
    print(f"  Image    : {os.path.basename(image_path)}")
    print("=" * 60)

    confirm = input("\nConfirm upload? (yes/no): ").lower()
    if confirm not in ['yes', 'y']:
        print("Operation cancelled.")
        input("\nPress Enter to continue...")
        return

    try:
        
        print("\n Uploading image to Storage...")

        file_name = f"patient_{patient_id}/{os.path.basename(image_path)}"
        mime_type, _ = mimetypes.guess_type(image_path)
        if not mime_type:
            mime_type = "image/jpeg"

        with open(image_path, "rb") as f:
            image_data = f.read()

        supabase.storage.from_(BUCKET_NAME).upload(
            path=file_name,
            file=image_data,
            file_options={"content-type": mime_type, "upsert": "true"}
        )

        
        public_url = supabase.storage.from_(BUCKET_NAME).get_public_url(file_name)
        print(f" Image uploaded successfully!")
        print(f"   URL: {public_url}")

    
        print("\n Saving record to analysis_history...")

        record = supabase.table("analysis_history").insert({
            "patient_id": patient_id,
            "doctor_id": doctor_id,
            "image_path": public_url,
            # analysis_date → يتضاف تلقائي من الداتا بيز (DEFAULT NOW())
            # result        → يتضاف بعدين من موديل الـ AI
            # confidence    → يتضاف بعدين من موديل الـ AI
        }).execute()

        record_id = record.data[0]['id'] # type: ignore
        print(f" Record saved successfully! (Analysis ID: {record_id})")

        print("\n" + "=" * 60)
        print(" Done! X-Ray uploaded and linked successfully.")
        print(f"   Analysis ID : {record_id}")
        print(f"   Patient     : {patient_name}")
        print(f"   Doctor      : {doctor_name}")
        print(f"   Image URL   : {public_url}")
        print("=" * 60)

    except Exception as e:
        print(f"\n Error: {e}")

    input("\nPress Enter to continue...")


def view_analysis_history():
    clear_screen()
    print("=" * 60)
    print("       KOA - ANALYSIS HISTORY")
    print("=" * 60)

    try:
        result = supabase.table("analysis_history").select(
            "id, patient_id, doctor_id, image_path, result, confidence, analysis_date"
        ).order("analysis_date", desc=True).execute()

        if not result.data:
            print("\nNo records found.")
        else:
            print(f"\nTotal Records: {len(result.data)}\n")
            print(f"{'ID':<5} {'Patient':<10} {'Doctor':<10} {'Result':<8} {'Confidence':<12} {'Date':<20}")
            print("-" * 70)

            for row in result.data:
                result_val   = str(row.get('result', 'N/A') or 'N/A') # type: ignore
                confidence   = str(row.get('confidence', 'N/A') or 'N/A') # type: ignore
                date         = str(row.get('analysis_date', 'N/A'))[:16] # type: ignore

                print(f"{row['id']:<5} {row['patient_id']:<10} {row['doctor_id']:<10} " # type: ignore
                      f"{result_val:<8} {confidence:<12} {date:<20}")

    except Exception as e:
        print(f"\n Error: {e}")

    input("\nPress Enter to continue...")


def show_menu():
    clear_screen()
    print("=" * 60)
    print("       KOA - X-RAY MANAGEMENT SYSTEM")
    print("=" * 60)
    print("\n[1] Upload New X-Ray")
    print("[2] View Analysis History")
    print("[0] Exit")
    print("\n" + "=" * 60)

def main():
    while True:
        show_menu()
        choice = input("\nEnter your choice: ").strip()

        if choice == "1":
            upload_xray()
        elif choice == "2":
            view_analysis_history()
        elif choice == "0":
            clear_screen()
            print("\nGoodbye!\n")
            break
        else:
            print("\n Invalid choice!")
            input("\nPress Enter to continue...")

if __name__ == "__main__":
    main()