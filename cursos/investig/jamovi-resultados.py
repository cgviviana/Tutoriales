"""Verifica el CSV ficticio. Descriptives: n, missing, mean, median, mode, sample SD, variance, range, min/max, inclusive quartiles (R type 7)."""
from pathlib import Path
import csv, statistics as s
with Path(__file__).with_name("jamovi-datos-practica.csv").open(encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
for col in ("minutos_estudio", "minutos_traslado"):
    a = [float(r[col]) for r in rows if r[col] != ""]
    q1, median, q3 = s.quantiles(a, n=4, method="inclusive")
    m, sd = s.mean(a), s.stdev(a)
    print(col, dict(n=len(a), missing=len(rows)-len(a), mean=m, median=median,
        mode=s.mode(a), sd=sd, variance=s.variance(a), min=min(a), max=max(a),
        range=max(a)-min(a), q1=q1, q3=q3, iqr=q3-q1, cv=sd/m*100))
