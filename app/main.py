# from fastapi import FastAPI
# from app.routes import auth
# from app.database import Base, engine

# app = FastAPI()

# # Create DB tables
# Base.metadata.create_all(bind=engine)

# # Include your routers
# app.include_router(auth.router)

# @app.get("/")
# def root():
#     return {"message": "API is running"}



from fastapi import FastAPI
from app.routes import auth
from app.database import Base, engine

app = FastAPI()

# Create tables automatically on startup
Base.metadata.create_all(bind=engine)

# Include routers
app.include_router(auth.router)

@app.get("/")
def root():
    return {"message": "API is running"}
