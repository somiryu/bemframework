#!/usr/bin/env node
/* =========================================================================
   Sincroniza contenido del BEM Brain hacia el sitio
   =========================================================================
   El sitio no lee el cerebro en tiempo de build (Netlify no tiene acceso a
   bem-mcp/). En su lugar, este script lee las notas canónicas y genera
   módulos TypeScript que sí se versionan con el sitio:

     src/lib/content/brain/glossary.generated.ts   ← 01_conceptos_core/glosario_bem.md

   Uso:
     node scripts/sync-brain.mjs                 # usa BEM_BRAIN_DIR o la ruta por defecto
     BEM_BRAIN_DIR=/ruta/a/wiki_brain node scripts/sync-brain.mjs

   El script imprime avisos (duplicados, siglas corregidas, uso de
   «recompensa» fuera del sentido neurológico) para que la corrección se
   haga en el cerebro, que es la fuente de verdad, no en el sitio.
   ========================================================================= */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

const DEFAULT_BRAIN = join(
	process.env.HOME ?? '',
	'Library/CloudStorage/GoogleDrive-azaharjuegos@gmail.com/My Drive/AZ-F2P/_Free To Play/F2P - BEM Project/bem-mcp/bem-brain/wiki_brain'
);
const brainDir = process.env.BEM_BRAIN_DIR || DEFAULT_BRAIN;

if (!existsSync(brainDir)) {
	console.error(`No encuentro el BEM Brain en: ${brainDir}\nDefine BEM_BRAIN_DIR.`);
	process.exit(1);
}

/** Decisiones editoriales que el sitio aplica sobre el cerebro. */
const OVERRIDES = {
	// El glosario la define como estímulo externo, lo que contradice la nota
	// canónica gfr_framework.md. El sitio publica la versión del modelo GFR.
	Reward:
		'En el modelo GFR, la R es la respuesta o activación neurológica del jugador al recibir feedback: autoeficacia, satisfacción, alivio o logro. Los premios externos (puntos, medallas, bonos) no son recompensas sino metas diferidas.',
	// Confirmado por Javier (2026-12-16): las siglas se desarrollan así.
	BEM: 'Siglas de Behavior, Experience, Meaning. Disciplina de diseño de sistemas motivacionales que aplica diseño de juegos, teorías de la motivación humana y diseño sistémico a contextos que no son juegos.'
};

const warnings = [];

/** [[nota|Texto]] → Texto ; [[nota]] → nota legible */
function stripWikilinks(text) {
	return text
		.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
		.replace(/\[\[([^\]]+)\]\]/g, (_, n) => n.split('/').pop().replace(/_/g, ' '));
}

function clean(cell) {
	return stripWikilinks(cell.replace(/\*\*/g, '').trim()).replace(/\s+/g, ' ');
}

function slugify(s) {
	return s
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

/* ---------- Glosario ---------- */

function buildGlossary() {
	const src = join(brainDir, '01_conceptos_core/glosario_bem.md');
	const md = readFileSync(src, 'utf8');
	const rows = md.split('\n').filter((l) => /^\|\s*\*\*/.test(l));

	const seen = new Map();
	const terms = [];

	for (const row of rows) {
		const cells = row.split('|').slice(1, -1);
		if (cells.length < 3) continue;
		let [a, b, def] = cells.map(clean);
		def = cells.slice(2).map(clean).join(' | ');
		if (b === '—' || b === '-') b = '';

		// La misma pareja aparece a veces dos veces, con ES y EN invertidos.
		const key = [a, b].filter(Boolean).map((x) => x.toLowerCase()).sort().join('::');
		if (seen.has(key)) {
			warnings.push(`Duplicado en el glosario: «${a}» / «${b}» (se publica una sola vez).`);
			continue;
		}
		seen.set(key, true);

		if (OVERRIDES[a]) {
			if (def !== OVERRIDES[a]) warnings.push(`«${a}»: el sitio usa la definición confirmada, distinta a la del cerebro.`);
			def = OVERRIDES[a];
		}

		if (!OVERRIDES[a] && /recompensa/i.test(def) && !/neurol/i.test(def + a + b)) {
			warnings.push(`«${a}»: usa «recompensa» fuera del sentido neurológico — revisar en el cerebro.`);
		}

		terms.push({ id: slugify(a), term: a, alt: b, definition: def });
	}

	terms.sort((x, y) => x.term.localeCompare(y.term, 'es', { sensitivity: 'base' }));
	return { terms, source: '01_conceptos_core/glosario_bem.md' };
}

/* ---------- Escritura ---------- */

const outDir = join(root, 'src/lib/content/brain');
mkdirSync(outDir, { recursive: true });

const glossary = buildGlossary();
const stamp = new Date().toISOString().slice(0, 10);

writeFileSync(
	join(outDir, 'glossary.generated.ts'),
	`/* GENERADO por scripts/sync-brain.mjs el ${stamp} — no editar a mano.
   Fuente: BEM Brain · ${glossary.source}
   Para cambiar una definición, edítala en el cerebro y vuelve a correr el script. */

export interface GlossaryTerm {
	id: string;
	/** Término tal como lo nombra el cerebro (ES o EN). */
	term: string;
	/** Equivalente en el otro idioma, si existe. */
	alt: string;
	/** Definición (en español: el cerebro las redacta en español). */
	definition: string;
}

export const GLOSSARY_SYNCED_AT = '${stamp}';

export const glossary: GlossaryTerm[] = ${JSON.stringify(glossary.terms, null, '\t')};
`
);

console.log(`Glosario: ${glossary.terms.length} términos → src/lib/content/brain/glossary.generated.ts`);
if (warnings.length) {
	console.log(`\nAvisos para corregir en el cerebro (${warnings.length}):`);
	for (const w of warnings) console.log(`  · ${w}`);
}
