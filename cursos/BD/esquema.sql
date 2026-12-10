PRAGMA foreign_keys = ON;
CREATE TABLE clientes (
 id_cliente INTEGER PRIMARY KEY,
 nombre TEXT NOT NULL,
 email TEXT UNIQUE
);
CREATE TABLE productos (
 id_producto INTEGER PRIMARY KEY,
 nombre TEXT NOT NULL,
 precio INTEGER NOT NULL CHECK(precio >= 0),
 stock INTEGER NOT NULL CHECK(stock >= 0)
);
CREATE TABLE ventas (
 id_venta INTEGER PRIMARY KEY,
 id_cliente INTEGER NOT NULL REFERENCES clientes(id_cliente),
 fecha TEXT NOT NULL
);
CREATE TABLE detalle_venta (
 id_venta INTEGER NOT NULL REFERENCES ventas(id_venta),
 id_producto INTEGER NOT NULL REFERENCES productos(id_producto),
 cantidad INTEGER NOT NULL CHECK(cantidad > 0),
 precio_unitario INTEGER NOT NULL CHECK(precio_unitario >= 0),
 PRIMARY KEY (id_venta,id_producto)
);
