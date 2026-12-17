# Forja · registro de entrenos

**App:** https://javidelrey72-cell.github.io/forja/ (ábrela en Safari y elige «Añadir a pantalla de inicio»).

App web instalable (PWA) para registrar entrenos de gimnasio en el iPhone. Rutinas ilimitadas, funciona sin conexión y guarda los datos solo en el móvil (IndexedDB), sin cuenta ni servidor.

Sin dependencias ni paso de compilación: HTML, CSS y JavaScript. La misma app se empaqueta como **app de iPhone** con [Capacitor](https://capacitorjs.com) (carpeta `ios/`, ver más abajo).

| Archivo | Qué es |
|---|---|
| `index.html` | Página de entrada |
| `app.js` | Toda la lógica y las pantallas |
| `db.js` | Guardado en IndexedDB |
| `coach.js` | Asistente sin conexión: base de conocimiento con fuentes citadas y buscador |
| `hevy-import.js` | Importación del CSV exportado de Hevy |
| `exercises.js`, `exercises-ek.js` | Biblioteca de 276 ejercicios (250 con ilustración) |
| `img/ex/` | Ilustraciones de los ejercicios |
| `tools/` | Script que genera las ilustraciones y la lista (no se publica) |
| `styles.css` | Diseño neutro (modo oscuro por defecto) |
| `sw.js` | Service worker (modo offline) |
| `manifest.webmanifest`, `icons/` | Instalación en la pantalla de inicio |
| `native.js` | Funciones de la app de iPhone (avisos, vibración, pantalla encendida, compartir); en la web no hace nada |
| `ios/` | Proyecto de Xcode de la app de iPhone |
| `package.json`, `capacitor.config.json`, `scripts/` | Configuración de Capacitor |
| `node_modules/@capacitor*/…` | Solo los plugins que Xcode necesita (se guardan para no tener que instalar nada) |

## Probar en el ordenador

```bash
python3 -m http.server 8000
```

Abre http://localhost:8000.

## Publicar una actualización

1. Cambia los archivos.
2. En `sw.js`, sube el número de `VERSION` (p. ej. `forja-v1.0.1`); sin esto, los iPhone siguen usando la versión guardada.
3. Si cambias la web, ejecuta también `npm run ios` para que la app de iPhone lleve los mismos archivos.
4. Sube los cambios a `main` y copia `main` en la rama `gh-pages` (`git push origin main:gh-pages`): GitHub Pages publica esa rama en un par de minutos. Al abrir la app aparecerá «Nueva versión disponible · Toca para actualizar». Tus datos no se tocan.

## App de iPhone (Xcode)

Necesitas un Mac con Xcode 26 o posterior (Capacitor 8; Xcode 26 pide macOS Sequoia 15.6 o posterior).

1. Abre `ios/App/App.xcodeproj` con Xcode y espera a que termine de descargar los paquetes.
2. Proyecto **App** → target **App** → **Signing & Capabilities** → **Team**: elige tu cuenta (sirve una cuenta gratuita, *Personal Team*).
3. Conecta el iPhone, elígelo arriba y pulsa ▶.

Con una cuenta gratuita la app deja de abrir a los 7 días y hay que volver a pulsar ▶; con el Apple Developer Program (de pago) dura un año.

En la app de iPhone, al terminar el descanso llega una notificación aunque la app esté en segundo plano, vibra, la pantalla se mantiene encendida durante el entreno y «Exportar copia» abre la hoja de compartir de iOS.

**Actualizar la app tras cambiar la web** (en un ordenador con Node 22 o posterior):

```bash
npm install
```

```bash
npm run ios
```

`npm run ios` copia la web a `www/` y la mete en `ios/App/App/public`. Después, en Xcode, pulsa ▶ otra vez.

## Ilustraciones

Las ilustraciones vienen del proyecto [Everkinetic](https://github.com/everkinetic/data) (Greg Priday), con licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Se han recortado, unido y reducido, y se comparten con la misma licencia (ver `img/ex/LICENCIA.txt`). Para regenerarlas:

```bash
python3 tools/build-everkinetic.py RUTA_A_everkinetic/data
```

## Fuentes de los cálculos

- 1RM estimado: fórmula de Epley (1985), `peso × (1 + reps / 30)`, solo con series de 10 repeticiones o menos (Reynolds et al., *J Strength Cond Res* 2006;20(3):584-592).
- Series por grupo muscular (resumen semanal): cada serie cuenta 1 para el músculo principal y 0,5 para cada secundario, el método «fraccional» de Pelland et al. (*Sports Med* 2025, doi:10.1007/s40279-025-02344-w). Los secundarios se asignan por patrón de movimiento solo en ejercicios compuestos; las fuentes de cada patrón están en `exercises.js` (`secondaryFor`).
- Descanso por defecto de 90 s: el ACSM (2009) recomienda 1-2 min para cargas de 6-12 RM y 3-5 min para cargas de 1-6 RM (*Med Sci Sports Exerc* 2009;41(3):687-708).

## Asistente

No es un modelo de lenguaje: busca la pregunta en `coach.js`, donde cada respuesta resume un estudio o guía publicada y cita su fuente, o calcula la respuesta con los entrenos guardados. Si no hay respuesta verificada, lo dice. Para añadir un tema, añade una entrada a `KB` con su fuente.
