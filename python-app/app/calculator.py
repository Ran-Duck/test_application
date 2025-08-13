from typing import Iterable

def add(a: float, b: float) -> float:
    return a + b


def divide(a: float, b: float) -> float:
    if b == 0:
        raise ZeroDivisionError("division by zero")
    return a / b


def moving_average(seq: Iterable[float], window: int) -> float:
    seq = list(seq)
    if window <= 0:
        raise ValueError("window must be > 0")
    if len(seq) < window:
        raise ValueError("window larger than sequence")
    s = sum(seq[-window:])
    return s / window
