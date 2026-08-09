# Publicar MTG_Facts en GitHub Pages

GitHub Pages es la opción elegida porque este sitio solo usa HTML, CSS y JavaScript. No requiere servidor, base de datos ni pagos mensuales.

## Estado actual

- Repositorio: `https://github.com/d-correalr/mtg-facts-tools`
- Sitio público: `https://d-correalr.github.io/mtg-facts-tools/`
- Fuente de Pages: rama `main`, carpeta `/ (root)`.
- HTTPS obligatorio: activado.

## Primera publicación

1. Iniciar sesión en GitHub y crear un repositorio público llamado `mtg-facts-tools`.
2. Subir **el contenido de esta carpeta `site`** a la raíz del repositorio. `index.html` debe quedar en la raíz, no dentro de otra carpeta `site`.
3. Abrir `Settings` → `Pages`.
4. En `Build and deployment`, elegir `Deploy from a branch`.
5. Seleccionar la rama `main`, la carpeta `/ (root)` y guardar.
6. Esperar la publicación. La URL normalmente tendrá esta forma:

   `https://TU-USUARIO.github.io/mtg-facts-tools/`

## Actualizaciones

Después de conectar el repositorio local, cada cambio enviado a `main` actualizará el sitio. No hay proceso de compilación ni dependencias que mantener.

## Antes de anunciarlo

- Abrir la URL pública en móvil y escritorio.
- Probar el cambio ES/EN, el cálculo y el botón del canal.
- Verificar que el enlace de PayPal configurado abre la página de pago correcta.
- No poner una cantidad fija en la URL para que cada persona decida cuánto aportar.
- Mantener `affiliateUrl` y `analyticsEndpoint` vacíos hasta decidir esas funciones.

## PayPal

El enlace de pago configurado es:

`https://www.paypal.com/ncp/payment/EHFH6A4RKKSWY`

Antes de anunciarlo, el propietario debe abrirlo en una ventana privada y confirmar el nombre público, la moneda y cualquier importe mostrado. Una transacción, conversión de moneda o retiro puede generar comisiones según el tipo de pago y la cuenta.
