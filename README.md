# titila · Tu casa brilla, sin enredos.

Prototipo académico (PMV) para **Marketing Analytics · Universidad Central** (Zulieth Sánchez y Francisco González).  
Aplicación web React + Vite con función serverless (`POST /api/chat` en `api/chat.js`) para calcular, cotizar, asesorar con Gemini y reservar kits de luces navideñas a la medida para hogares y comercios en Bogotá.

## Tecnologías

- **React 19 + TypeScript**
- **Vite** (preset estándar para Vercel)
- **Tailwind CSS v4**
- **Lucide React** (íconos)
- **Función serverless en Vercel (`api/chat.js`)**: endpoint `POST /api/chat` conectado a la API de Google Gemini con respaldo local automático en modo básico (`src/lib/asesor.ts`); las reservas del formulario se guardan localmente en `localStorage`.

## Cómo correr el proyecto en local

1. Instala las dependencias:

```bash
npm install
```

2. Inicia el servidor de desarrollo:

```bash
npm run dev
```

3. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

4. (Opcional) Ejecuta las pruebas unitarias de la calculadora y el asesor:

```bash
npx --yes tsx --test src/lib/calculator.test.ts src/lib/asesor.test.ts
```

## Cómo desplegar en Vercel

1. Sube este repositorio a GitHub, GitLab o Bitbucket (o usa `vercel` CLI).
2. En **Vercel**, importa el proyecto y verifica los ajustes del preset **Vite**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Configura las variables de entorno en **Project Settings → Environment Variables** (para Production, Preview y Development según corresponda):
   - `GEMINI_API_KEY`: tu clave de API de Google Gemini (nunca la expongas en el frontend ni la subas al repositorio).
   - `GEMINI_MODEL`: identificador del modelo de Gemini a usar en producción, por ejemplo `gemini-2.5-flash`.
4. Asegúrate de incluir en el repositorio:
   - El endpoint serverless `POST /api/chat` en `api/chat.js` (Vercel lo publica automáticamente como función serverless bajo `/api/chat`).
   - El archivo de instrucciones del asesor en `agent/asesor-titila.md`, leído por `api/chat.js` para enviarlo como `systemInstruction` a Gemini.
5. Haz clic en **Deploy** (o redespliega después de guardar las variables de entorno).

## Estructura principal

- `api/chat.js`: función serverless ESM para `POST /api/chat` que valida mensajes, lee `agent/asesor-titila.md` y consulta la API de Gemini usando `GEMINI_API_KEY` y `GEMINI_MODEL`.
- `agent/asesor-titila.md`: prompt base (`systemInstruction`) con reglas de negocio, precios y tono del **Asesor Arma tu kit**.
- `src/lib/calculator.ts`: fórmulas de cálculo para Árbol, Balcón/ventana, Fachada y Vitrina, formato COP y catálogo.
- `src/lib/asesor.ts`: cliente del asesor (`getReply` y `getReplyWithMode`) conectado a `POST /api/chat` con respaldo local automático en modo básico (`buildRuleReply`) y detección de recomendaciones (`extractKitRecommendation`).
- `src/components/ChatAsesor.tsx`: sección del asesor y burbuja flotante inferior derecha.
- `src/components/ReservationForm.tsx`: formulario con las 20 localidades de Bogotá + Fuera de Bogotá y almacenamiento en `localStorage`.
