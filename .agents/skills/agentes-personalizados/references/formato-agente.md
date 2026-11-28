# Especificación de Formato de Archivos de Agente

En Google Antigravity, un agente personalizado se compone de un encabezado de metadatos en **YAML frontmatter** y un cuerpo de instrucciones en **Markdown**.

---

## 1. Bloque de Frontmatter YAML

El encabezado debe estar delimitado al inicio del archivo por tres guiones (`---`).

```yaml
---
name: nombre-del-agente
description: Descripción clara de las responsabilidades del agente y cuándo invocarlo.
model: gemini-3.8-flash
mainAgent: true
subagent: true
tools:
  - read_file
  - edit_file
  - run_command
  - search_web
permissions:
  file_access: workspace
  network: ask
  terminal_sandbox: strict
skills:
  - agy-customizations
---
```

### Tabla de Campos

| Campo | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `name` | string | **Sí** | Identificador único del agente. Debe usar minúsculas y guiones (ej. `release-manager`, `sql-optimizer`). |
| `description` | string | **Sí** | Explica qué hace el agente y cuándo debe usarse. Este campo es leído por el orquestador para decidir delegaciones automáticas. |
| `model` | string | No | Especifica el modelo base a ejecutar. Opciones típicas: `gemini-3.8-flash`, `gemini-3.7-flash`, `gemini-pro`, o `inherit`. |
| `mainAgent` | boolean | No (def: `false`) | Permite que el usuario inicie una sesión interactiva primaria directamente con este agente (`agy --agent <name>`). |
| `subagent` | boolean | No (def: `true`) | Permite que otros agentes puedan invocar a este agente en segundo plano mediante `invoke_subagent`. |
| `tools` | array[string] | No | Lista de herramientas explícitamente habilitadas para el agente. Si se omite, hereda el conjunto global por defecto. Acotar esta lista evita saturación y confusión de herramientas. |
| `permissions` | object | No | Define límites de seguridad granulares para el agente (política de acceso a archivos, sandbox, red, autorizaciones de ejecución). |
| `skills` | array[string] | No | Lista de nombres de habilidades que el agente debe tener disponibles o precargadas en su contexto. |

---

## 2. Configuración de Permisos (`permissions`)

Permite acotar los privilegios de ejecución del agente para garantizar seguridad:

```yaml
permissions:
  file_access: workspace   # Opciones: "workspace" (solo archivos locales), "allow" (acceso total), "ask" (pedir confirmación fuera del workspace)
  network: enabled         # Opciones: "enabled", "ask", "disabled"
  terminal_sandbox: strict # Opciones: "strict", "proceed-in-sandbox", "always-proceed"
  read_only: false         # Booleano para forzar modo de solo lectura (sin mutaciones de archivos)
```

---

## 3. Cuerpo de Instrucciones (Markdown Body)

El contenido bajo el frontmatter YAML constituye el **System Prompt** o directriz del agente. Se recomienda estructurarlo de la siguiente manera:

1. **# Identidad y Rol:** Quién es el agente, cuál es su propósito principal y su tono de comunicación.
2. **# Reglas de Comportamiento:** Restricciones estrictas que nunca debe violar (ej. "nunca sobrescribir variables de entorno de producción", "preservar comentarios preexistentes").
3. **# Procedimientos Operativos (Runbooks):** Pasos ordenados que debe ejecutar al recibir una tarea.
4. **# Criterios de Finalización y Validación:** Cómo verifica el agente que su trabajo fue exitoso antes de reportar al usuario o agente padre.

