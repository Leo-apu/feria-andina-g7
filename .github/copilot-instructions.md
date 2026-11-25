# Instrucciones para GitHub Copilot

Este repositorio contiene el proyecto **Feria Andina**, organizado como monorepo con `web/` y `api/`.

## 1. Stack Tecnológico
- **Frontend (`web/`):** React, TypeScript, Vite, Tailwind CSS, Vitest.
- **Backend (`api/`):** Node.js, Express, TypeScript.

## 2. Comandos Clave
- **Frontend tests:** `npm run test` o `npx vitest run` dentro de `web/`.
- **Frontend dev:** `npm run dev` dentro de `web/`.
- **Backend dev:** `npm run dev` dentro de `api/`.

## 3. Convenciones de Desarrollo
- Utilizar TypeScript en modo estricto en todo el código.
- Definir interfaces y tipos explícitos para todas las funciones y entidades de dominio.
- En lógica financiera o de carrito: redondear siempre totales a 2 decimales y validar que no existan valores negativos inválidos.
- Todo desarrollo de lógica debe incluir sus correspondientes tests unitarios con Vitest.

## 4. Restricciones Críticas (Lo que NO se debe hacer)
- NUNCA generar, incluir o sugerir claves secretas, contraseñas o archivos `.env`.
- NO sugerir la instalación de paquetes o dependencias de terceros para operaciones que puedan resolverse de forma nativa en TypeScript.
- NO alterar la arquitectura ni el stack base definido sin autorización explícita.
- Generar explicaciones, documentación y comentarios en **español**.
