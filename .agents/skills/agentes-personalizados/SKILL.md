---
name: agentes-personalizados
description: >-
  Guía completa para diseñar, configurar, gestionar e invocar agentes personalizados (custom agents)
  en Google Antigravity basándose en la especificación oficial de Antigravity 2.0 y el blog oficial.
  Usa esta habilidad cuando el usuario necesite crear agentes a medida, entender su estructura YAML/Markdown,
  configurar herramientas y permisos, o invocarlos vía CLI, GUI o como subagentes orquestados.
---

# Habilidad: Agentes Personalizados (Custom Agents)

Esta habilidad proporciona el estándar, la arquitectura y los procedimientos para crear, configurar e invocar **Agentes Personalizados** en el ecosistema de Google Antigravity (Antigravity 2.0, Antigravity CLI e IDE).

---

## 1. Visión General

Los agentes personalizados permiten evolucionar de un asistente de propósito general hacia una **división del trabajo especializada**. Resuelven dos problemas fundamentales:
1. **Falta de especialización:** Eliminan la necesidad de reexplicar reglas de negocio, guías de estilo, herramientas y convenciones del proyecto en cada prompt.
2. **Saturación del contexto (Context Window Bloat):** Reducen el consumo de tokens y evitan la "confusión de herramientas" al delimitar el conjunto específico de herramientas, permisos y directrices que cada agente necesita.

---

## 2. Ubicación y Descubrimiento de Archivos

Los agentes personalizados se definen mediante archivos Markdown (`.md`) con encabezados YAML frontmatter y se descubren automáticamente según su nivel de ámbito:

| Ámbito | Ruta de Archivo | Propósito / Control de Versiones |
| :--- | :--- | :--- |
| **Proyecto / Workspace** (Recomendado) | `.agents/agents/<nombre>.md`<br>o `.agents/agents/<nombre>/agent.md` | Específico del proyecto actual. Se commitea al repositorio (Git) para compartirlo con el equipo. |
| **Global (Usuario / Máquina)** | `~/.gemini/config/agents/<nombre>.md` | Disponible en cualquier proyecto dentro de la máquina local. |
| **Paquete / Plugin** | `.agents/plugins/<plugin>/agents/<nombre>.md` | Empaquetado y distribuido a través de plugins del Agent Marketplace. |

> [!NOTE]
> **Prioridad de carga:** Las definiciones locales del workspace tienen máxima prioridad y sobrescriben cualquier agente global o predefinido con el mismo nombre.
> Más detalles en [references/rutas-y-descubrimiento.md](references/rutas-y-descubrimiento.md).

---

## 3. Estructura y Campos del Archivo de Agente

Cada agente combina metadatos de configuración en su bloque **YAML frontmatter** y directrices operativas en su **cuerpo Markdown**.

### Plantilla Básica

```markdown
---
name: mi-agente-personalizado
description: Propósito conciso del agente y cuándo debe intervenir.
model: gemini-3.8-flash
mainAgent: true
subagent: true
tools:
  - read_file
  - edit_file
  - run_command
permissions:
  file_access: workspace
  network: ask
---

# Rol y Persona
Instrucciones del sistema que definen la especialidad, el tono y la función del agente.

## Flujo de Trabajo
1. Paso 1...
2. Paso 2...

## Reglas de Validación
- Regla 1...
```

### Campos del Frontmatter

* **`name`** *(string, requerido)*: Identificador único del agente, en minúsculas y separado por guiones (ej. `code-auditor`, `dependency-modernizer`).
* **`description`** *(string, requerido)*: Explica las capacidades y el rol del agente. Esencial para que el agente orquestador padre sepa cuándo delegar trabajo en él.
* **`model`** *(string, opcional)*: Modelo de lenguaje base (ej. `gemini-3.8-flash`, `gemini-3.7-flash`, `gemini-pro` o `inherit`).
* **`mainAgent`** *(boolean, opcional, por defecto `false`)*: Si es `true`, permite lanzar este agente como sesión interactiva principal.
* **`subagent`** *(boolean, opcional, por defecto `true`)*: Si es `true`, otros agentes pueden invocarlo dinámicamente como subagente en segundo plano.
* **`tools`** *(lista de strings, opcional)*: Conjunto restringido de herramientas autorizadas (ej. `read_file`, `edit_file`, herramientas MCP).
* **`permissions`** *(objeto, opcional)*: Límites de ejecución y seguridad (acceso a archivos fuera del workspace, ejecución de comandos, red).
* **`skills`** *(lista de strings, opcional)*: Habilidades precargadas o accesibles para el agente.

> Para ver la especificación detallada de cada campo y opciones avanzadas, consulta [references/formato-agente.md](references/formato-agente.md).

---

## 4. Métodos de Invocación (Simetría de Ejecución)

A diferencia de sistemas donde los agentes custom están relegados solo a tareas en segundo plano, en Antigravity existe **simetría de ejecución**:

### A. Como Sesión Interactiva Primaria
* **Desde la CLI de Antigravity (`agy`):**
  ```bash
  agy --agent <nombre-del-agente>
  ```
* **Desde la GUI (Antigravity 2.0 / IDE):** Seleccionar el agente desde el selector desplegable al abrir una nueva conversación.
* **Cambio dinámico en sesión activa:** Usar el comando `/agents` para abrir el panel de gestión y conmutar de agente (bifurca el contexto de forma segura sin perder historial).

### B. Como Subagente en Segundo Plano (Orquestación)
* Invocado por un agente padre usando la herramienta `invoke_subagent`:
  * Modos de workspace disponibles:
    * `inherit`: Comparte el directorio y estado del agente padre.
    * `branch`: Crea un árbol de trabajo Git aislado (`git worktree`) para cambios seguros en paralelo.
    * `share`: Comparte el repositorio subyacente sin duplicar almacenamiento.
* Definición al vuelo durante la conversación usando `define_subagent`.

### C. Programáticamente (Gemini API / SDK)
* Integración directa mediante `client.interactions.create` apuntando al archivo del agente.

> Consulta [references/invocacion-y-orquestacion.md](references/invocacion-y-orquestacion.md) para ejemplos de comandos, orquestación y scripts.

---

## 5. Procedimiento Paso a Paso: Crear un Nuevo Agente en este Proyecto

Cuando el usuario solicite crear o registrar un nuevo agente personalizado a nivel de proyecto:

1. **Crear el directorio local:** Asegurar que exista la carpeta `.agents/agents/` en la raíz del proyecto.
2. **Redactar el archivo del agente:** Crear `.agents/agents/<nombre-del-agente>.md`.
3. **Definir el frontmatter YAML:**
   - Asignar un `name` limpio y descriptivo en kebab-case.
   - Escribir una `description` clara que oriente la delegación autónoma.
   - Establecer `mainAgent` y `subagent` según el uso previsto.
   - Limitar `tools` estrictamente a lo que necesita el agente.
4. **Redactar el cuerpo Markdown:**
   - Declarar el rol/persona del agente.
   - Definir los pasos y validaciones de su especialidad.
5. **Verificar y Probar:**
   - Comprobar que el archivo se visualice en la lista de agentes disponibles (`/agents` o `agy --agent <nombre>`).

---

## 6. Ejemplos de Referencia Incluidos

- [examples/code-auditor.md](examples/code-auditor.md): Auditor de código y seguridad para PRs (modo lectura y análisis estricto).
- [examples/dependency-modernizer.md](examples/dependency-modernizer.md): Especialista en actualización segura de dependencias y pruebas de regresión.

