from fastapi import APIRouter

router = APIRouter()

@router.post("/register")
def register(user: dict):
    return {"message": "User registered", "data": user}


@router.post("/login")
def login(user: dict):
    return {"message": "Login success"}