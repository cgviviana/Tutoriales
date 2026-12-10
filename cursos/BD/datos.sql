PRAGMA foreign_keys = ON;
INSERT INTO clientes VALUES (1,'Ana','ana@example.invalid'),(2,'Luis','luis@example.invalid'),(3,'Marta','marta@example.invalid');
INSERT INTO productos VALUES (1,'Cuaderno',5000,10),(2,'Lapiz',1500,30),(3,'Regla',2500,8),(4,'Borrador',1000,15);
INSERT INTO ventas VALUES (101,1,'2026-12-01'),(102,2,'2026-12-02'),(103,1,'2026-12-03');
INSERT INTO detalle_venta VALUES (101,1,2,5000),(101,2,3,1500),(102,3,1,2500),(103,1,1,5000),(103,2,2,1500);
