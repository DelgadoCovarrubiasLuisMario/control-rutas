# Control de Rutas - Sistema de Gestión de Cargas

Aplicación web sencilla para el control y gestión de cargas de transporte.

## Características

- ✅ Registro de nuevas cargas con generación automática de folio
- ✅ Consulta de cargas por folio
- ✅ Almacenamiento local (los datos se guardan en el navegador)
- ✅ Interfaz moderna y responsive

## Cómo usar

1. Abre el archivo `index.html` en tu navegador web
2. Para registrar una nueva carga:
   - Completa todos los campos del formulario
   - Haz clic en "Guardar Carga"
   - Se generará automáticamente un folio (ej: CR-0001, CR-0002, etc.)
3. Para consultar una carga:
   - Ve a la pestaña "Consultar Carga"
   - Ingresa el folio de la carga
   - Haz clic en "Buscar" o presiona Enter

## Datos que se registran

- **Tipo de Vehículo**: Selección entre equipos estándar y especializados
- **Ruta**: Punto de salida y destino (todos los estados de EE.UU.)
- **Tipo de Carga**: Carga General o Hazmat
- **Fecha y Hora de Salida**: Fecha y hora programadas de salida
- **Fecha y Hora Estimada de Llegada**: Fecha y hora estimada de llegada

## Notas

- Los datos se almacenan en el navegador (localStorage)
- Cada carga recibe un folio único automáticamente
- La aplicación funciona completamente offline
- Compatible con todos los navegadores modernos

