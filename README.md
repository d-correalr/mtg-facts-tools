# MTG_Facts Prerelease Deck Planner

Landing bilingüe y calculadora estática para decks de prerelease de 40 cartas.

## Ejecutar localmente

```powershell
python -m http.server 8765 --directory site
```

Abrir `http://127.0.0.1:8765`.

## Conectar enlaces

Editar `config.js`:

- `creatorUrl`: canal o perfil principal.
- `supportUrl`: enlace de aportes voluntarios.
- `affiliateUrl`: enlace aprobado por el programa de afiliados.
- `analyticsEndpoint`: endpoint opcional que acepte eventos JSON con `sendBeacon`.

Los enlaces al canal y a futuros afiliados reciben parámetros UTM. El enlace de pago se conserva exactamente como fue entregado. Mientras los valores estén vacíos, la interfaz no muestra botones incompletos ni recopila datos.

El canal de YouTube ya está configurado como `creatorUrl` y el enlace de pago de PayPal está configurado como `supportUrl`.

## Publicación

El sitio está publicado mediante GitHub Pages en:

`https://d-correalr.github.io/mtg-facts-tools/`

GitHub Pages es gratuita para este sitio desde un repositorio público y no requiere servidor ni proceso de compilación. Ver `DEPLOY_GITHUB_PAGES.md`.

## Modelo de cálculo

- Recomienda 16, 17 o 18 tierras según perfil y curva media.
- Distribuye los espacios de tierras básicas proporcionalmente a los símbolos de color introducidos.
- Las tierras fijadoras ocupan espacios del total de tierras.
- Advierte sobre total distinto de 40, pocas criaturas, pocos costes 2–3, top end pesado, interacción baja y splashes sin suficiente fijación.

Es una guía educativa; no sustituye revisar los costes dobles, el fixing real ni la calidad del pool.
