# Avance-de-proyecto-desarrollo-fullstack---MVP-inventario-limpieza-CRUD-en-memoria-con-Express
Backend inicial de inventario de productos de limpieza para una empresa real 

Introducción
En esta entrega deberás presentar el primer avance formal de tu proyecto final, combinando la idea general del sistema con un backend funcional mínimo (MVP), desarrollado únicamente con los conocimientos vistos hasta este punto del curso.
Este avance es conceptual y técnico y será la base sobre la cual se construirá el proyecto completo durante las siguientes semanas.
Se decidió retomar un proyecto abandonado de los primeros semestres al inicio de mi carrera, el cual es la creación de un inventario de productos de limpieza de un negocio real, esta idea surgió con la necesidad de poder ayudar a mi familia con el negocio familiar, ya que el negocio cuenta con un sistema arcaico de hojas de Excel y muchos datos sin optimizar, viendo esta necesidad decidí adentrarme en esta problemática para tratar de optimizar procesos y mejorar el sistema en general, al inicio fue un proyecto muy sencillo con arreglos en Python pero ahora se retoma el proyecto con los conocimientos adquiridos en clase y con la ayuda de Postman, Node.js y JavaScript. 

Objetivos y parte conceptual del proyecto (idea del proyecto y MVP)
•	¿Qué quieres desarrollar? Un backend (API REST) para administrar un inventario básico de productos de limpieza de usos domestico e industrial, incluirá funciones como: listar productos, registrar nuevos productos, actualizar datos, eliminar productos. 
•	¿Qué problema resuelve tu proyecto? Mejorar el inventario de una empresa pequeña de productos de limpieza (DISMAG: distribuidora de mayor garantía) con la ayuda de un MVP que brinde un control centralizado del inventario para saber que productos existen y cuanto stock hay.
•	¿A quién va dirigido? A la empresa de mi familia “Dismag” para su uso en la bodega/tienda.
•	¿Cuál es el enfoque principal del sistema?  El enfoque principal es gestionar productos (la entidad principal) mediante un CRUD usando una API con Node.js + Express y Postman.


MVP (Producto Mínimo Viable)
•	¿Qué es lo mínimo que debe funcionar en tu proyecto? Un backend que, al ejecutarse localmente, permita hacer un CRUD completo sobre productos de limpieza usando Postman.
•	¿Qué funcionalidades incluye esta primera versión?
Las siguientes en base al CRUD de productos:
1.	GET /productos -- listar todos.
2.	POST /productos -- crear producto.
3.	PUT /productos/ id -- actualizar producto.
4.	DELETE /productos/ id -- eliminar producto.
5.	Datos en memoria (arreglo productos).
6.	Probado en Postman.
7.	Documentación pública desde Postman.
•	¿Qué funcionalidades quedarán fuera por ahora?
1.	Base de datos (todavía no se debe implementar).
2.	Login/usuarios/roles.
3.	 Reportes.
4.	Exportar/importar Excel / Aspel.
5.	 Entradas/salidas de inventario por movimientos (eso ya sería otra entidad).
Entregables:
Postman:  
https://documenter.getpostman.com/view/51906994/2sBXVoAThs
