# 🚀 CRUD Angular 17 + Angular Material

Aplicación frontend CRUD de usuarios usando Angular 17 moderno:

* Standalone components
* Signals
* Nueva sintaxis (`@if`, `@for`)
* Angular Material
* API local con json-server

---

# 📦 1. Requisitos

* Node.js (>= 18)
* Angular CLI

```bash
npm install -g @angular/cli
```

---

# 🚀 2. Crear el proyecto

```bash
ng new crud-angular17 --standalone --routing --style=css
cd crud-angular17
```

---

# 🎨 3. Instalar Angular Material

```bash
ng add @angular/material
```

Opciones recomendadas:

* Theme: cualquiera
* Typography: Yes
* Animations: Yes

---

# 🔌 4. Configuración importante

### ✔ `app.config.ts`

Aquí se configuran providers globales:

```ts
provideRouter(routes),
provideHttpClient()
```

---

### ✔ `main.ts`

Bootstrap limpio:

```ts
bootstrapApplication(AppComponent, appConfig)
```

---

# 📁 5. Estructura recomendada

```
src/app/
│── core/
│   └── services/
│── shared/
│   └── models/
│── features/
│   └── users/
```

---

# 🧠 6. Generar componentes y servicios

```bash
ng generate component features/users --standalone
ng generate service core/services/user
```

---

# 🌐 7. API local (json-server)

Instalar:

```bash
npm install -g json-server
```

Crear archivo `db.json`:

```json
{
  "users": [
    { "id": 1, "name": "Jorge", "email": "jorge@mail.com" }
  ]
}
```

Ejecutar API:

```bash
json-server --watch db.json
```

---

# ▶️ 8. Ejecutar la app

```bash
ng serve
```

Abrir en navegador:

```
http://localhost:4200
```

---

# ✅ 9. Funcionalidades implementadas

* Crear usuario
* Editar usuario
* Eliminar usuario
* Validación de formularios
* Tabla con Angular Material
* Estado con signals

---

# 🔥 10. Comandos útiles

### Generar componente

```bash
ng g c nombre-componente --standalone
```

### Generar servicio

```bash
ng g s nombre-servicio
```

### Levantar proyecto

```bash
ng serve
```

### Build producción

```bash
ng build
```

---

# ⚠️ Notas importantes (Angular 17)

* ❌ No usar NgModules
* ✅ Usar `standalone: true`
* ✅ Usar `app.config.ts` para providers
* ✅ Usar `inject()` en lugar de constructor (recomendado)
* ✅ Usar signals para estado

---

# 🚀 11. Mejoras futuras

* Usar `MatDialog` para formularios
* Usar `MatSnackBar` para notificaciones
* Manejar loading state con signals
* Separar en componentes reutilizables
* Implementar interceptors

---

# 👨‍💻 Autor

Proyecto base para aprendizaje de Angular moderno 🚀
