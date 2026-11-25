# Guía para Asistentes de IA (AGENTS.md)

Este repositorio corresponde a **Feria Andina**, una plataforma digital para la comercialización y difusión de productos artesanales y regionales.

---

## 1. Estructura del Repositorio

El proyecto se organiza en dos áreas principales:
- `web/`: Aplicación cliente (frontend).
- `api/`: Servicio backend y API REST.
- `docs/`: Documentación, guías y comparativas técnicas.

---

## 2. Stack Tecnológico

### Frontend (`web/`)
- **Librería/Framework:** React con TypeScript.
- **Bundler y Tooling:** Vite.
- **Testing:** Vitest para pruebas unitarias y de integración.
- **Estilos:** Tailwind CSS / CSS moderno (Mobile-First).

### Backend (`api/`)
- **Runtime y Framework:** Node.js con Express y TypeScript.
- **Testing:** Vitest o Jest para pruebas de endpoints y servicios.

---

## 3. Comandos Principales

### En `web/`
- Instalar dependencias: `npm install`
- Servidor de desarrollo: `npm run dev`
- Compilación de producción: `npm run build`
- Ejecutar tests: `npm run test` (o `npx vitest run`)

### En `api/`
- Instalar dependencias: `npm install`
- Servidor de desarrollo: `npm run dev`
- Compilación: `npm run build`
- Iniciar servicio: `npm run start`

---

## 4. Convenciones de Código y Arquitectura

1. **Tipado estricto:** Usar siempre TypeScript en modo estricto. Definir tipos e interfaces explícitos para entidades de dominio (productos, ítems de carrito, usuarios, órdenes).
2. **Nomenclatura:**
   - Archivos y carpetas utilitarias: `camelCase` o `kebab-case`.
   - Componentes React: `PascalCase` (ej. `BotonCarrito.tsx`).
   - Funciones puras y utilitarias: `camelCase` (ej. `calcularTotal.ts`).
3. **Manejo monetario y cálculos:**
   - Precios y totales deben redondearse de forma segura a 2 decimales.
   - Validar invariantes de negocio (ej. cantidades y precios no pueden ser negativos).
4. **Testing:**
   - Todo módulo o función de lógica de negocio debe contar con tests unitarios asociados (`.test.ts` o `.spec.ts`).
   - Cobertura de casos base, casos límite (edge cases) y validaciones de errores.

---

## 5. Lo que la IA NO debe hacer (Restricciones Críticas)

- **Seguridad:** NUNCA crear ni subir archivos `.env`, claves API, tokens o credenciales al repositorio.
- **Dependencias:** NO instalar librerías externas o utilitarias (como `lodash`, `moment`, etc.) para operaciones que puedan resolverse de forma nativa con TypeScript/JavaScript moderno, salvo solicitud explícita.
- **Alcance:** NO cambiar el framework ni la estructura general de carpetas sin confirmación previa del equipo.
- **Código muerto:** NO dejar código comentado, funciones sin uso ni imports innecesarios.
- **Lenguaje:** La documentación, comentarios de código y respuestas al equipo deben ser en **español**.
