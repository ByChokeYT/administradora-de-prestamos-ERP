# 🤝 Guía de Contribución (Contributing Guidelines)

¡Gracias por tu interés en colaborar con **Administradora de Préstamos (Ultimate Loan Manager ERP)**! Este proyecto es de código abierto y agradecemos enormemente las contribuciones de la comunidad para mejorarlo, corregir errores y añadir nuevas funciones.

Para garantizar un proceso de desarrollo ordenado, sigue estas directrices:

---

## 🚀 ¿Cómo puedes colaborar?

Puedes contribuir de tres maneras principales:
1. **Reportar Errores (Bugs)**: Si encuentras un fallo en el sistema o un error visual.
2. **Sugerir Características (Features)**: Proponer mejoras o nuevas herramientas.
3. **Enviar Código (Pull Requests)**: Corregir errores tú mismo o implementar nuevas características.

---

## 🛠️ Proceso de Desarrollo y Pull Requests

Si deseas enviar contribuciones de código, sigue este flujo de trabajo estándar:

### 1. Bifurcar (Fork) el Repositorio
Crea una copia de este repositorio en tu cuenta personal de GitHub haciendo clic en el botón **Fork** en la parte superior derecha de la página.

### 2. Clonar y Configurar Entorno
Clona tu bifurcación localmente y sigue las instrucciones del [README.md](README.md) para levantar el proyecto y la base de datos en tu entorno local.

### 3. Crear una Rama (Branch)
Siempre trabaja tus cambios en una rama específica y descriptiva:
```bash
git checkout -b feature/nombre-de-la-mejora
# o para corrección de bugs:
git checkout -b bugfix/nombre-del-bug
```

### 4. Estándares de Código y Buenas Prácticas
* **Estilo Laravel**: Sigue las guías de estilo de código oficiales de Laravel (PSR-12).
* **Migraciones**: Si realizas cambios en la estructura de la base de datos, crea una nueva migración con `php artisan make:migration` y asegúrate de actualizar el archivo de volcado `ulm.sql` si es necesario.
* **Código Limpio**: Evita dejar archivos basura, comentarios de depuración (`dd()`, `dump()`, `var_dump()`) o código muerto.

### 5. Confirmar Cambios (Commits)
Realiza confirmaciones con mensajes claros y concisos en español:
```bash
git commit -m "feat: agrega modulo de alertas por SMS"
git commit -m "fix: corrige calculo de interes en amortizaciones decrecientes"
```

### 6. Enviar Pull Request (PR)
1. Haz un push de tus cambios a tu bifurcación:
   ```bash
   git push origin feature/nombre-de-la-mejora
   ```
2. Ve al repositorio original en GitHub y verás un aviso para abrir un **Pull Request**.
3. Explica detalladamente los cambios realizados, qué problemas resuelve y cómo probarlo.

---

## 💬 Código de Conducta

* **Respeto**: Sé amable, constructivo y colaborativo con todos los miembros y contribuidores.
* **Claridad**: Escribe descripciones de problemas o pull requests legibles y detalladas para facilitar el trabajo de revisión.

---

## 🏆 Soporte y Contacto del Mantenedor

Si tienes dudas avanzadas sobre la estructura o la arquitectura contable y financiera del ERP, puedes ponerte en contacto con el mantenedor oficial del proyecto:

👤 **José Luis Choquevillca**
* 💼 **[LinkedIn](https://www.linkedin.com/in/jose-luis-choquevillca)**
* 🌐 **[Portafolio Web (bychoke)](https://portafolio-bychoke.netlify.app)**
* ☕ **[Invítame un Café](https://www.buymeacoffee.com/choque151jr)**
