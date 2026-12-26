# Prisma · Cotizador comercial

Aplicación estática en español para preparar e imprimir cotizaciones en soles peruanos (PEN).
Los datos solo viven en la página actual. Al recargar se restaura el ejemplo.

## Ejecutar en local

Desde la carpeta que contiene index.html, con Python 3 instalado, ejecuta

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre http://127.0.0.1:8000/ y detén el servidor con Ctrl+C.
También puedes abrir index.html directamente. No hay dependencias ni compilación.

## Probar el ejemplo

1. Completa la dirección opcional del cliente. Comprueba que el diseño (S/ 4,500) y las cinco plantillas (S/ 300 cada una) suman S/ 6,000. El IVA de ejemplo del 16 % añade S/ 960 y el total es S/ 6,960.
2. Cambia el IVA a 0 y agrega una unidad de «Revisión» por S/ 250. El total debe ser S/ 6,250. Elimina esa fila para volver a S/ 6,000.
3. Introduce una cantidad negativa y comprueba que se bloquea la impresión. Corrige la cantidad y pulsa **Imprimir cotización**. En el diálogo puedes guardar como PDF si tu navegador lo permite.

Para personalizar el ejemplo, edita las llamadas a `agregar` al final de app.js y el cliente y la tasa inicial en index.html. Verifica la tasa aplicable antes de emitir una cotización.

## Publicar en GitHub Pages

1. Crea un repositorio vacío en GitHub con Pages disponible. Si partes del repositorio local recién inicializado, sustituye USUARIO y REPOSITORIO y ejecuta desde su raíz

   ```sh
   git add AGENTS.md README.md index.html estilos.css app.js netlify.toml
   git commit -m "Inicializa el cotizador comercial"
   git remote add origin https://github.com/USUARIO/REPOSITORIO.git
   git push -u origin main
   ```

2. En **Settings → Pages → Build and deployment**, elige **Deploy from a branch**, selecciona **main** y **/(root)** y pulsa **Save**.
3. Cuando termine el despliegue, abre la URL indicada en Pages y repite la prueba del ejemplo. Los siguientes cambios enviados a main se publicarán automáticamente.

Para otro alojamiento estático, copia index.html, estilos.css y app.js juntos en la carpeta pública.

## Publicar en Netlify

Sube el contenido de `cotizador` al repositorio remoto con `index.html` y `netlify.toml` en la raíz. Importa ese repositorio en Netlify y selecciona la rama `main`.

- **Base directory** — dejar en blanco.
- **Build command** — dejar en blanco.
- **Publish directory** — `.` (un punto).

Pulsa **Deploy site**. Netlify sirve los archivos estáticos directamente.
