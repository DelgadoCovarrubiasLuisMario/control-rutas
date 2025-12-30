# 📚 Instrucciones para Subir a GitHub y Configurar GitHub Pages

## Paso 1: Crear el Repositorio en GitHub

1. Ve a [GitHub.com](https://github.com) e inicia sesión
2. Haz clic en el botón **"+"** (arriba a la derecha) y selecciona **"New repository"**
3. Configura el repositorio:
   - **Repository name**: `control-rutas` (o el nombre que prefieras)
   - **Description**: "Sistema de control y gestión de cargas de transporte"
   - **Visibility**: Elige **Public** (necesario para GitHub Pages gratuito) o **Private**
   - ⚠️ **NO marques** "Initialize this repository with a README" (ya tenemos archivos)
4. Haz clic en **"Create repository"**

## Paso 2: Conectar el Repositorio Local con GitHub

Después de crear el repositorio, GitHub te mostrará instrucciones. Ejecuta estos comandos en la terminal (desde la carpeta `control-rutas`):

```bash
# Asegúrate de estar en la carpeta control-rutas
cd control-rutas

# Agrega el repositorio remoto (reemplaza TU_USUARIO con tu nombre de usuario de GitHub)
git remote add origin https://github.com/TU_USUARIO/control-rutas.git

# Cambia el nombre de la rama a 'main' (si es necesario)
git branch -M main

# Sube el código a GitHub
git push -u origin main
```

**Nota**: Si GitHub te pide autenticación, puedes usar:
- **Personal Access Token** (recomendado): Ve a Settings > Developer settings > Personal access tokens > Tokens (classic) y crea uno con permisos `repo`
- O usa **GitHub CLI** (`gh auth login`)

## Paso 3: Configurar GitHub Pages

1. En tu repositorio de GitHub, ve a **Settings** (Configuración)
2. En el menú lateral izquierdo, busca y haz clic en **Pages**
3. En la sección **Source** (Fuente):
   - Selecciona **"Deploy from a branch"**
   - En **Branch**, selecciona **`main`**
   - En **Folder**, selecciona **`/ (root)`**
4. Haz clic en **Save** (Guardar)

## Paso 4: Acceder a tu Aplicación

Después de unos minutos, tu aplicación estará disponible en:
```
https://TU_USUARIO.github.io/control-rutas/
```

GitHub te mostrará la URL exacta en la página de Settings > Pages.

## Comandos Útiles para Futuras Actualizaciones

Cada vez que hagas cambios y quieras actualizar la aplicación:

```bash
cd control-rutas

# Ver qué archivos han cambiado
git status

# Agregar todos los cambios
git add .

# Hacer commit con un mensaje descriptivo
git commit -m "Descripción de los cambios"

# Subir los cambios a GitHub
git push
```

GitHub Pages se actualizará automáticamente en unos minutos.

## Solución de Problemas

### Si tienes problemas con la autenticación:
- Usa un Personal Access Token en lugar de tu contraseña
- O configura SSH keys para GitHub

### Si la página no carga:
- Verifica que el archivo `index.html` esté en la raíz del repositorio
- Espera 5-10 minutos después de activar GitHub Pages
- Revisa que la rama y carpeta estén configuradas correctamente

### Si necesitas cambiar la URL:
- Puedes usar un dominio personalizado en Settings > Pages
- O renombrar el repositorio (esto cambiará la URL)

## Nota Importante sobre los Datos

⚠️ **Los datos se guardan en localStorage del navegador**, lo que significa:
- Cada usuario verá solo sus propios datos
- Los datos no se comparten entre usuarios
- Si se limpia el caché del navegador, se pierden los datos

Para una aplicación de producción, necesitarías un backend y base de datos.

