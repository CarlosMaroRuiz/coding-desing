# Scripts de desarrollo

Esta carpeta contiene pequeños scripts para automatizar tareas repetitivas del proyecto.

## Ejecutar el menú

El punto de entrada es `scripts/index.ts`. El comando de `package.json` es:

```json
{
	"scripts": {
		"script": "tsx scripts/index.ts"
	}
}
```

Para abrir el menú interactivo, ejecuta:

```bash
npm run script
```

El menú muestra los comandos registrados en el objeto `commands` de `index.ts`:

```text
¿Qué script quieres ejecutar?
1. feature
Selecciona una opción:
```

Después de elegir un comando, el script solicita el nombre necesario y ejecuta la función correspondiente.

## Ejecutar un comando directamente

También puedes enviar el nombre del comando como argumento, sin abrir el menú:

```bash
npm run script feature
```

## Uso rápido

Abre el menú interactivo:

```bash
npm run script
```

Para ejecutar un comando directamente:

```bash
npm run script feature
```

Para agregar otro comando:

1. Crea una función en un archivo dentro de `scripts`.
2. Impórtala en `index.ts`.
3. Añádela al objeto `commands`.

```typescript
const commands = {
	feature: createFeature,
	component: createComponent
} as const
```

El menú mostrará automáticamente el nuevo comando.

## Scripts disponibles

| Comando | Qué hace |
| --- | --- |
| `feature` | Crea una feature React dentro de `src/feature`. |

`index.ts` muestra el menú y `create_feature.ts` contiene la lógica interna del comando `feature`.
