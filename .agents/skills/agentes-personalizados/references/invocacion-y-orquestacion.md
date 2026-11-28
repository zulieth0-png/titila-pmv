# Guía de Invocación y Orquestación de Agentes

Antigravity ofrece soporte simétrico de primer nivel: un agente personalizado puede operar tanto como **sesión interactiva principal** como **subagente en segundo plano**.

---

## 1. Invocación como Sesión Interactiva Primaria

Permite interactuar directamente con el agente como copiloto principal de la sesión de trabajo.

### A. Desde la CLI (`agy`)
Para iniciar una sesión interactiva bajo el rol de un agente específico:
```bash
# Iniciar directamente con un agente del proyecto o global
agy --agent code-auditor

# Iniciar pasando una instrucción inicial (modo batch o prompt directo)
agy --agent code-auditor "Revisa los cambios de seguridad en el módulo de autenticación"
```

### B. En Sesión Activa mediante el Comando Slash `/agents`
Dentro del chat de la CLI o de Antigravity IDE / Antigravity 2.0:
1. Escribe `/agents` y presiona Enter.
2. Se desplegará el panel interactivo con la lista de agentes disponibles (workspace, globales y built-in).
3. Selecciona el agente deseado para cambiar de rol. El sistema realiza un fork seguro del contexto manteniendo el historial relevante.

### C. Desde la Interfaz Gráfica (Antigravity 2.0 Desktop / IDE)
* Al abrir un **New Chat**, haz clic en el selector de modelo/agente en la barra superior.
* Selecciona el agente personalizado de la lista desplegable.

---

## 2. Invocación como Subagente en Segundo Plano

Un agente orquestador o la sesión principal puede delegar tareas especializadas en agentes secundarios concurrentes.

### A. Uso de `invoke_subagent`
El agente orquestador emite la llamada de herramienta `invoke_subagent`:

```json
{
  "TypeName": "code-auditor",
  "Role": "Security Code Auditor",
  "Prompt": "Analiza las modificaciones en src/auth/jwt.ts buscando posibles vulnerabilidades de inyección o tokens expirados.",
  "Model": "inherit",
  "Workspace": "branch"
}
```

### Modos de Espacio de Trabajo (`Workspace`):
* **`inherit` (por defecto):** El subagente opera en el mismo directorio de trabajo y comparte las modificaciones en vivo con el padre.
* **`branch`:** Crea un árbol de trabajo Git aislado (`git worktree`) ramificado a partir de la rama actual. Ideal para que el subagente pruebe refactorizaciones o parches sin alterar el código de trabajo del usuario.
* **`share`:** Comparte el repositorio subyacente sin duplicar almacenamiento en disco, permitiendo ramificación independiente rápida.

### B. Notificaciones Reactivas y Comunicación
* Los subagentes se ejecutan asíncronamente en segundo plano.
* El sistema despierta de forma reactiva al agente orquestador cuando el subagente finaliza o envía un mensaje (`send_message`). **No se requiere sondeo (polling) activo**.

---

## 3. Invocación Programática (Gemini API & SDK)

Para flujos de CI/CD automatizados o scripts en Python/TypeScript:

```python
from google import genai

client = genai.Client()

response = client.interactions.create(
    agent="antigravity-preview",
    input="Audita la seguridad de los últimos cambios antes del despliegue.",
    environment={
        "type": "remote",
        "sources": [
            {
                "type": "file",
                "path": ".agents/agents/code-auditor.md"
            }
        ]
    }
)

print(response.output_text)
```

