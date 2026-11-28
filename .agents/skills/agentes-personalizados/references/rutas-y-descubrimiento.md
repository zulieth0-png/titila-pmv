# Rutas de Archivos y Mecanismo de Descubrimiento

Antigravity localiza y registra automáticamente los agentes disponibles escaneando directorios específicos según su nivel de visibilidad.

---

## 1. Ámbitos de Almacenamiento

### A. Nivel de Proyecto / Workspace (Recomendado para equipos)
* **Rutas estándar:**
  - `.agents/agents/<nombre>.md`
  - `.agents/agents/<nombre>/agent.md`
  - `.agent/agents/<nombre>.md` *(alternativa compatible)*
* **Ubicación:** Dentro de la raíz del proyecto o repositorio Git.
* **Ventajas:**
  - Versionable en Git: todos los miembros del equipo comparten los mismos agentes especializados.
  - Sobrescribe cualquier agente global o del sistema con el mismo nombre.
  - No contamina configuraciones globales de la máquina.

### B. Nivel Global de Usuario / Máquina
* **Rutas estándar:**
  - `~/.gemini/config/agents/<nombre>.md`
  - `~/.gemini/antigravity/agents/<nombre>.md`
* **Ventajas:**
  - Disponible en cualquier sesión o proyecto que abras en esa máquina.
  - Ideal para asistentes personales que usas en múltiples repositorios.

### C. Nivel de Paquetes / Plugins
* **Ruta:** `.agents/plugins/<plugin-id>/agents/<nombre>.md`
* **Ventajas:**
  - Se distribuyen en lote junto con skills, reglas y servidores MCP a través del Plugin Marketplace.

---

## 2. Orden de Precedencia y Sobrescritura

Cuando dos o más agentes comparten el mismo identificador (`name`), Antigravity resuelve el conflicto usando la siguiente jerarquía (de mayor a menor prioridad):

1. **Workspace Project (`.agents/agents/`)**: Agente local definido en el proyecto.
2. **Configuraciones Declaradas (`agents.json`)**: Agentes explícitamente declarados en la configuración del workspace.
3. **Global Discovery (`~/.gemini/config/agents/`)**: Agentes en el directorio del usuario local.
4. **Built-in Agents**: Agentes integrados por defecto (`research`, `self`, `image-generator`).

---

## 3. Ejemplo de Estructura de Directorios en un Proyecto

```text
mi-proyecto/
├── .git/
├── .agents/
│   ├── agents/
│   │   ├── code-auditor.md
│   │   └── dependency-modernizer.md
│   ├── skills/
│   │   └── agentes-personalizados/
│   │       ├── SKILL.md
│   │       ├── references/
│   │       └── examples/
│   └── rules/
│       └── AGENTS.md
├── src/
└── package.json
```

