from fastapi import FastAPI
app = FastAPI(title="DeLua API")

@app.get("/api/saude")
def saude():
    return {"ok": True}