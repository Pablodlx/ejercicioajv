# Ajv – Ejercicio

Servicio web en Node.js con Express y Ajv que valida dos JSON distintos por dos rutas `POST`.

## Requisitos

- Node.js 18+

## Instalación

```bash
npm install
```

## Ejecutar

```bash
npm start
```

Servidor por defecto en `http://localhost:3000`.

## Rutas

### 1) Validación de usuario

- Método: `POST`
- URL: `/users/validate`
- Schema: `schemas/user.schema.json`

#### JSON válido de ejemplo

```json
{
	"name": "Ana",
	"email": "ana@example.com",
	"age": 30
}
```

### 2) Validación de producto

- Método: `POST`
- URL: `/products/validate`
- Schema: `schemas/product.schema.json`

#### JSON válido de ejemplo

```json
{
	"id": "PROD_1234",
	"title": "Teclado mecánico",
	"price": 59.99,
	"inStock": true
}
```

## Códigos de respuesta

- `200`: JSON válido
- `422`: JSON inválido o cualquier otro error (incluye JSON malformado)
