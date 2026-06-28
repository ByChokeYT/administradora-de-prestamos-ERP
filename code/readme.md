# 🚀 Guía de Modernización y Migración — Ultimate Loan Manager ERP

Este documento detalla el proceso completo, técnico y sistemático para migrar y modernizar el ERP **Ultimate Loan Manager** desde Laravel 9/Bootstrap 4/Livewire 2 hasta **Laravel 12**, **Bootstrap 5** y **Livewire 3/4** sin romper las funcionalidades del sistema ni sus 22 módulos independientes.

---

## 🛠️ Resumen del Stack Tecnológico

| Componente | Versión Original | Versión Laravel 10 | Versión Laravel 11 | Versión Laravel 12 (Actual) |
| :--- | :--- | :--- | :--- | :--- |
| **PHP** | 8.0+ | ^8.1 | ^8.1 / ^8.2 | **^8.2 / ^8.3+** |
| **Laravel Framework** | v9.52.21 | ^10.0 | ^11.0 | **^12.0** |
| **Laravel Passport** | ^11.0 | ^12.0 | ^12.0 | **^12.0** |
| **Laravel Modules** | ^9.0 | ^10.0 | ^11.0 | **^12.0** |
| **Livewire** | ^2.12 | ^2.12 | ^3.0 | **^3.0 / ^4.0** |
| **Spatie Permission** | ^5.5 | ^5.5 | ^6.0 | **^6.0** |
| **Spatie Backup** | ^8.1 | ^8.1 | ^8.1 | **^9.0** |
| **DomPDF** | ^1.0 | ^2.0 | ^2.0 | **^3.0** |
| **Milon Barcode** | ^9.0 | ^10.0 | ^11.0 | **^13.0** |
| **Yajra DataTables** | ^10.0 | ^10.0 | ^11.0 | **^12.0** |

---

## 📦 FASE 1 — Backup, Git y Preparación
Antes de iniciar cualquier actualización, se implementó una red de seguridad completa:
1. **Respaldos de Base de Datos:** Exportación total a `/home/bychoke/Proyectos/Administradora de préstamos/ultimate-loan-manager/backup_ulm_20260622.sql`.
2. **Control de Versiones:** Inicialización de repositorio git con commit base y rama de migración `migracion-laravel12`.

---

## 🚀 FASES 2 a 4 — Actualización del Framework (Laravel 9 → 12)

La actualización del framework se realizó de manera incremental paso a paso para identificar colisiones de dependencias con rapidez:

### 1. Migración de Laravel 9 a Laravel 10
* **Dependencias Actualizadas:** Framework a `^10.0`, Passport a `^12.0`, Modules a `^10.0`, Barcode a `^10.0`, DomPDF a `^2.0`.
* **Eliminación:** Paquete obsoleto y abandonado `fruitcake/laravel-cors` (ya integrado en el núcleo de Laravel).
* **Cambios en Código:**
  * **Tipados en Middleware:** El método `redirectTo` en `app/Http/Middleware/Authenticate.php` fue actualizado con tipado estricto `Request $request` y tipo de retorno `?string`.
  * **Excepciones:** Limpieza del manejador `app/Exceptions/Handler.php` para adaptarlo a la firma de Laravel 10 sin duplicar lógica del framework.

### 2. Migración de Laravel 10 a Laravel 11
* **Dependencias Actualizadas:** Framework a `^11.0`, Modules a `^11.0`, Livewire a `^3.0`, Spatie Permission a `^6.0`.
* **Cambios Críticos de Spatie Permission:**
  * El espacio de nombres (namespace) de los middlewares cambió de plural a singular:
    * `Spatie\Permission\Middlewares\PermissionMiddleware` ➡️ `Spatie\Permission\Middleware\PermissionMiddleware`
    * `Spatie\Permission\Middlewares\RoleMiddleware` ➡️ `Spatie\Permission\Middleware\RoleMiddleware`
    * `Spatie\Permission\Middlewares\RoleOrPermissionMiddleware` ➡️ `Spatie\Permission\Middleware\RoleOrPermissionMiddleware`
  * Se corrigieron en `app/Http/Kernel.php` para asegurar que las páginas "Clientela" y "Ajustes" no dieran error 500.

### 3. Migración de Laravel 11 a Laravel 12 (Actual)
* **Dependencias Actualizadas:** Framework a `^12.0`, Modules a `^12.0`, Spatie Backup a `^9.0`, DomPDF a `^3.0`, Barcode a `^13.0`, Yajra DataTables a `^12.0`, PHPUnit a `^11.0`, Collision a `^8.9`.
* **Ajuste de Configuración (Backup):**
  * La nueva versión `spatie/laravel-backup` requiere la clave `relative_path` dentro de `config/backup.php`. Se agregó `'relative_path' => null,` para evitar fallos en la detección de paquetes de Laravel.

---

## 🎨 FASE 5 — Migración de Bootstrap 4 a Bootstrap 5

El ERP utiliza un diseño basado en **AdminLTE 3** (que corre sobre Bootstrap 4). Para actualizar gradualmente a Bootstrap 5 sin alterar visualmente la aplicación:

### 1. Actualización de Atributos de JavaScript (Data Attributes)
Bootstrap 5 utiliza el prefijo `data-bs-` para todos sus componentes interactivos. Se debe realizar la sustitución de las siguientes directivas en los archivos Blade (`themes/adminlte/views/layouts/master.blade.php` y componentes de módulos):

* `data-toggle="..."` ➡️ `data-bs-toggle="..."`
* `data-target="..."` ➡️ `data-bs-target="..."`
* `data-dismiss="..."` ➡️ `data-bs-dismiss="..."`
* `data-slide="..."` ➡️ `data-bs-slide="..."`
* `data-ride="..."` ➡️ `data-bs-ride="..."`

### 2. Cambios en Formularios e Inputs
* Las clases de control de grillas como `custom-select` y `custom-control` se reemplazan por selectores nativos en Bootstrap 5:
  * `custom-select` ➡️ `form-select`
  * `custom-control custom-checkbox` ➡️ `form-check`
  * `custom-control-input` ➡️ `form-check-input`
  * `custom-control-label` ➡️ `form-check-label`
* Márgenes de formulario:
  * `form-group` ➡️ `mb-3` (Bootstrap 5 elimina `form-group` y usa utilidades de margen directo).

### 3. Utilidades de Flotación y Alineación
* `float-left` / `float-right` ➡️ `float-start` / `float-end` (Start/End reemplazan Left/Right para soporte RTL).
* `text-left` / `text-right` ➡️ `text-start` / `text-end`
* `mr-*` / `ml-*` (márgenes left/right) ➡️ `me-*` / `ms-*` (Margin End / Margin Start).
* `pr-*` / `pl-*` (paddings left/right) ➡️ `pe-*` / `ps-*`

---

## ⚡ FASE 6 — Migración de Livewire 2 a Livewire 3/4

Con la instalación de Livewire v3+, el ciclo de vida y comportamiento de los componentes reactivos cambió. Sigue estos lineamientos al editar módulos:

### 1. Inyección de Assets
* En v3, `@livewireStyles` y `@livewireScripts` se inyectan automáticamente. Se pueden remover o mantener (Livewire v3 las ignora elegantemente para compatibilidad).
* La directiva de Javascript global `window.livewire` pasó a ser `window.Livewire` (con L mayúscula).

### 2. Directivas de Enlace de Datos (Data Binding)
* En Livewire 2, el comportamiento por defecto de `wire:model` era reactivo en cada pulsación de tecla (`defer` era opcional).
* En Livewire 3, `wire:model` es diferido por defecto (`defer`). Si necesitas reactividad en tiempo real (ej. cálculos de cuotas al instante), debes usar:
  * `wire:model.live="..."` en lugar de `wire:model="..."`.

### 3. Declaración de Eventos en PHP
* En Livewire 2 se usaba la propiedad protegida `$listeners`:
  ```php
  protected $listeners = ['refreshTransactions' => 'render'];
  ```
* En Livewire 3 se recomienda utilizar el atributo de PHP `#[On]`:
  ```php
  use Livewire\Attributes\On;

  #[On('refreshTransactions')]
  public function refresh() { ... }
  ```

---

## 🛡️ FASE 7 — Auditoría, Verificación y Seguridad

Una vez realizadas las migraciones de plantillas y componentes:
1. **Comando de Limpieza Integral:**
   ```bash
   php artisan config:clear && php artisan cache:clear && php artisan route:clear && php artisan view:clear
   ```
2. **Pruebas de Transacciones Financieras:** Asegurar que los cálculos de préstamos, tasas de interés, amortizaciones y pasarelas de pago no tengan problemas de tipo flotante en PHP 8.2+.
3. **Verificación de Módulos:** Acceder a cada uno de los 22 módulos para comprobar que los proveedores de servicios (`ServiceProvider`) registren correctamente las rutas y vistas bajo Laravel 12.
