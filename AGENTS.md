# Reglas del Equipo de Agentes Personalizados

Este repositorio cuenta con un equipo de 4 agentes especializados configurados en `.agents/agents/`:

| Agente | Archivo | Rol Principal | Restricción Estricta |
| :--- | :--- | :--- | :--- |
| **Orquestador** | `.agents/agents/orquestador/agent.md` | Planifica, divide en tareas, delega y valida la entrega final. | **No programa:** Solo coordina y sintetiza. |
| **Frontend** | `.agents/agents/frontend/agent.md` | Interfaz, layout, responsive, CSS/Tailwind, modo claro/oscuro. | **No toca la lógica de datos.** |
| **Backend** | `.agents/agents/backend/agent.md` | Modelos de datos, persistencia, validaciones de negocio, APIs. | **No toca el diseño visual ni estilos.** |
| **QA** | `.agents/agents/qa/agent.md` | Pruebas de integración, unitarias, edge cases y reporte de fallos. | **No implementa fixes:** Solo prueba y reporta. |

## Protocolo de Trabajo

1. Toda petición de desarrollo web se canaliza a través de **`orquestador`**.
2. El orquestador delega primero en **`backend`** para asentar las estructuras de datos y validaciones.
3. El orquestador delega luego en **`frontend`** para maquetar y estilizar la UI conforme a las estructuras del backend.
4. El orquestador delega en **`qa`** para auditar y verificar tanto funcionalidad como diseño responsive y tema claro/oscuro.
5. Si QA reporta incidencias, el orquestador reasigna cada fallo al especialista respectivo (`frontend` o `backend`) y solicita una nueva validación a QA.
6. El orquestador presenta al usuario el resultado consolidado con el resumen de la aportación de cada subagente.

