# titila · Tu casa brilla, sin enredos.

Prototipo académico (PMV) para **Marketing Analytics · Universidad Central** (Zulieth Sánchez y Francisco González).  
Aplicación web 100% frontend para calcular, cotizar y reservar kits de luces navideñas medidas para hogares y comercios en Bogotá.

## Tecnologías

- **React 19 + TypeScript**
- **Vite** (preset estándar para Vercel)
- **Tailwind CSS v4**
- **Lucide React** (íconos)
- Sin backend ni llamadas externas a APIs (las reservas se guardan localmente en `localStorage` y el widget **Asesor Arma tu kit** funciona con un motor de reglas en `src/lib/asesor.ts`).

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
3. Haz clic en **Deploy**. No requiere variables de entorno para esta versión PMV.

## Estructura principal

- `src/lib/calculator.ts`: fórmulas de cálculo para Árbol, Balcón/ventana, Fachada y Vitrina, formato COP y catálogo.
- `src/lib/asesor.ts`: función asíncrona `getReply(mensajes)` lista para conectarse en el futuro a un endpoint `/api/chat`.
- `src/components/ChatAsesor.tsx`: sección del asesor y burbuja flotante inferior derecha.
- `src/components/ReservationForm.tsx`: formulario con las 20 localidades de Bogotá + Fuera de Bogotá y almacenamiento en `localStorage`.
