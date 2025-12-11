# from fastapi import APIRouter, Depends, HTTPException, status
# from sqlalchemy.orm import Session
# from app.schemas.auth_schema import UserCreate, UserLogin, Token
# from app.services.auth_service import register_user, authenticate_user, login_user
# from app.database import get_db  # assuming you have a get_db function

# router = APIRouter(prefix="/auth", tags=["auth"])

# @router.post("/register", response_model=Token)
# def register(user: UserCreate, db: Session = Depends(get_db)):
#     db_user = register_user(db, user.email, user.username, user.password)
#     return login_user(db_user)

# @router.post("/login", response_model=Token)
# def login(user: UserLogin, db: Session = Depends(get_db)):
#     db_user = authenticate_user(db, user.username, user.password)
#     if not db_user:
#         raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
#     return login_user(db_user)


# from app.utils.security import get_current_user
# from app.models.user import User

# @router.get("/me")
# def read_logged_in_user(current_user: User = Depends(get_current_user)):
#     return {
#         "id": current_user.id,
#         "email": current_user.email,
#         "username": current_user.username,
#     }


from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.schemas.auth_schema import UserCreate, UserLogin, Token
from app.services.auth_service import register_user, authenticate_user, login_user
from app.database import get_db
from app.utils.security import get_current_user
from app.models.user import User

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register", response_model=Token)
def register(user: UserCreate, db: Session = Depends(get_db)):
    db_user = register_user(db, user.email, user.username, user.password)
    return login_user(db_user)

@router.post("/login", response_model=Token)
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = authenticate_user(db, user.username, user.password)
    if not db_user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    return login_user(db_user)

@router.get("/me")
def read_logged_in_user(current_user: User = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "email": current_user.email,
        "username": current_user.username,
    }
