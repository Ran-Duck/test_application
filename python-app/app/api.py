from fastapi import FastAPI, Query
from pydantic import BaseModel
from .calculator import add, divide, moving_average

app = FastAPI(title="Sample Calculator API")

class AddReq(BaseModel):
    a: float
    b: float

@app.post("/add")
async def add_route(body: AddReq):
    return {"result": add(body.a, body.b)}

@app.get("/divide")
async def divide_route(a: float = Query(...), b: float = Query(...)):
    return {"result": divide(a, b)}

@app.get("/moving-average")
async def ma_route(values: str, window: int = 3):
    seq = [float(x) for x in values.split(",") if x]
    return {"result": moving_average(seq, window)}
