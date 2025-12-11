# from sqlalchemy.orm import Session
# from app.models.user import User
# from app.utils.security import hash_password, verify_password, create_access_token

# def register_user(db: Session, email: str, username: str, password: str):
#     hashed = hash_password(password)
#     user = User(email=email, username=username, hashed_password=hashed)
#     db.add(user)
#     db.commit()
#     db.refresh(user)
#     return user

# def authenticate_user(db: Session, username: str, password: str):
#     user = db.query(User).filter(User.username == username).first()
#     if not user:
#         return False
#     if not verify_password(password, user.hashed_password):
#         return False
#     return user

# def login_user(user):
#     token = create_access_token({"sub": user.username})
#     return {"access_token": token, "token_type": "bearer"}


from sqlalchemy.orm import Session
from app.models.user import User
from app.utils.security import hash_password, verify_password, create_access_token

def register_user(db: Session, email: str, username: str, password: str):
    hashed = hash_password(password)
    user = User(email=email, username=username, hashed_password=hashed)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

def authenticate_user(db: Session, username: str, password: str):
    user = db.query(User).filter(User.username == username).first()
    if not user:
        return False
    if not verify_password(password, user.hashed_password):
        return False
    return user

def login_user(user):
    token = create_access_token({"sub": user.username})
    return {"access_token": token, "token_type": "bearer"}
