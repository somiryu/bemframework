/* =========================================================================
   Markdown inline
   =========================================================================
   Varias páginas de /framework guardan su copy con sintaxis Markdown
   (**negrita**, *cursiva*) y lo mostraban tal cual — como texto plano, o
   inyectado sin interpretar vía {@html} — así que el usuario leía los
   asteriscos literales en pantalla (auditoría INF-04).

   `marked` ya es dependencia del proyecto (se usa en /ai). Esta función
   sólo envuelve `parseInline` para no repetir la importación y el cast en
   cada página, y para dejar constancia de por qué existe.
   ========================================================================= */

import { parseInline } from 'marked';

export function mdInline(text: string): string {
	return parseInline(text) as string;
}
