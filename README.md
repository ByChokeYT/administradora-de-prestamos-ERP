# 🏦 Administradora de Préstamos (Ultimate Loan Manager ERP)

[![Laravel Version](https://img.shields.io/badge/Laravel-12.x-FF2D20?style=for-the-badge&logo=laravel)](https://laravel.com)
[![Livewire Version](https://img.shields.io/badge/Livewire-3.x-4e56a6?style=for-the-badge)](https://laravel-livewire.com)
[![Bootstrap Version](https://img.shields.io/badge/Bootstrap-5.x-7952b3?style=for-the-badge&logo=bootstrap)](https://getbootstrap.com)
[![Database](https://img.shields.io/badge/MariaDB-10.x-003545?style=for-the-badge&logo=mariadb)](https://mariadb.org)
[![License](https://img.shields.io/badge/License-Open%20Source-blue.svg?style=for-the-badge)](#)

Un sistema integral y profesional de administración de préstamos, ahorros, contabilidad general y nómina, totalmente modernizado bajo **Laravel 12**, **Livewire 3** y **Bootstrap 5 / AdminLTE**. Diseñado para microfinancieras, cooperativas de crédito y prestamistas independientes.

Este repositorio es una versión de código abierto liberada para la comunidad de desarrollo con optimizaciones de rendimiento y de interfaz de usuario de grado de producción.

---

## 📖 Documentación Oficial

El manual de documentación interactivo detallado con los requisitos del servidor, guías de instalación web y manuales de usuario está disponible en:
👉 **[Ver Manual de Documentación (index.html)](documentacion/index.html)**

---

## ✨ Características del ERP

* **Gestión de Prestatarios**: Registro de clientes, información laboral, geolocalización, datos de garantes (codeudores) y archivos/documentos adjuntos.
* **Préstamos Flexibles**: Configuración de múltiples tipos de préstamos con amortizaciones diarias, semanales, quincenales o mensuales, tasas de interés flat o saldo deudor decreciente.
* **Contabilidad General Automatizada**: Plan de cuentas estándar (GL) integrado que registra pólizas automáticamente tras desembolsos o cobros de cuotas. Genera Balances Generales y Estado de Resultados en PDF.
* **Módulo de Ahorros**: Gestión de cuentas de depósito y retiro de fondos de clientes.
* **Administración de Personal y Nómina**: Control de accesos basado en roles y permisos avanzados, bitácora de auditoría detallada y procesamiento de planillas salariales.
* **Cálculos y Reportes en Tiempo Real**: Proyecciones de cobranza, reportes de mora calculada al instante, y hojas de ruta para cobradores de campo.

---

## ⚡ Optimizaciones Destacadas (Producción)

1. **Rendimiento de Base de Datos (SQL Optimization)**:
   * Implementamos índices estratégicos en la tabla `loans` (`status`, `disbursed_on_date`) para acelerar la carga de métricas analíticas del dashboard.
   * Agregamos un índice compuesto en la tabla `loan_repayment_schedules` (`loan_id`, `due_date`) y en `due_date`, reduciendo los tiempos de cálculo de moras en consultas masivas de segundos a milisegundos.
2. **Interfaz de Usuario Refinada (Sidebar Premium)**:
   * Corregimos los bugs de desbordamiento y truncamiento tosco en el menú de navegación de AdminLTE.
   * Diseñamos una transición fluida en estado colapsado (modo mini a `73px`), ocultando completamente textos y flechas para un visual limpio y centrado.
3. **Localización de Idioma**:
   * Adaptación completa de todas las interfaces del ERP al idioma español (Bolivia / Internacional).

---

## 🛠️ Instalación Rápida

### Requisitos Mínimos
* PHP >= 8.2
* Servidor MySQL >= 5.7 o MariaDB >= 10.3
* Composer
* Extensión PDO y CURL habilitadas en PHP

### Pasos de Configuración
1. Clone el repositorio y acceda a la carpeta del código fuente:
   ```bash
   cd ultimate-loan-manager/code
   ```
2. Instale las dependencias de PHP con Composer:
   ```bash
   composer install
   ```
3. Copie el archivo `.env.example` a `.env` y configure sus credenciales de base de datos:
   ```bash
   cp .env.example .env
   ```
4. Genere la clave de la aplicación:
   ```bash
   php artisan key:generate
   ```
5. Importe la base de datos `ulm.sql` inicial en su gestor de bases de datos o configure el `.env` y ejecute:
   ```bash
   php artisan migrate --seed
   ```
6. Inicie el servidor de desarrollo local:
   ```bash
   php artisan serve
   ```
   Abra `http://127.0.0.1:8000` en su navegador.

### Credenciales de Administrador por Defecto
* **Usuario**: `choque151.jl@gmail.com`
* **Contraseña**: `admin`

---

## 🤝 Autor y Trayectoria

Este proyecto fue **iniciado en 2018** por **José Luis Choquevillca** y ha sido adaptado, mantenido y optimizado progresivamente hasta su versión actual:

👤 **José Luis Choquevillca**

Si este proyecto te ha sido de utilidad, puedes conectar conmigo o apoyar mi trabajo a través de los siguientes enlaces:

* 💼 **[LinkedIn Profile](https://www.linkedin.com/in/jose-luis-choquevillca)**
* 🌐 **[Portafolio Web (bychoke)](https://portafolio-bychoke.netlify.app)**
* ☕ **[Invítame un Café](https://www.buymeacoffee.com/choque151jr)**

---

## 📝 Licencia
Este proyecto es software de código abierto distribuido bajo la licencia MIT.
