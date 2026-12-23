/* llms.txt (resumen con enlaces) y llms-full.txt (contenido completo en
   markdown) para motores de respuesta. Se construyen desde los mismos
   módulos de contenido que las páginas, así nunca se desalinean. */
import { framework, driverEntries, families, FRAMEWORK_REVIEWED_AT } from '$lib/content/framework';
import { caseFiles, driverDetails } from '$lib/content/experience';
import { liveGames, academy } from '$lib/content/games';
import { glossary, GLOSSARY_SYNCED_AT } from '$lib/content/brain/glossary.generated';
import { compareOrder, compareEntries, bemRow } from '$lib/content/compare';
import { blogData } from '$lib/content/blogData';
import { CREDENTIALS } from '$lib/content/site';
import { fiveNots } from '$lib/content/fiveNots';
import { guide, guideOrder, guideIntro, guideMeta, GUIDE_REVIEWED_AT } from '$lib/content/guide';
import { courseMethod, domainPages, domainOrder, domainReviewedAt, DOMAIN_REVIEWED_AT } from '$lib/content/domain';
import { foundations, theories, theoryRefs } from '$lib/content/foundations';
import { driverName, drivers } from '$lib/content/drivers';

/** Regla de la nota, tipos de fallo, misiones y plan de prueba de la página de cursos. */
function courseText(): string {
	const { grade, fail, missions, test } = courseMethod.es;
	const pairs = (l: { name: string; text: string }[]) => l.map((x) => `- **${x.name}.** ${x.text}`).join('\n');
	return [
		'',
		`### ${grade.title}`,
		grade.rule,
		`${grade.fitsTitle}: ${grade.fits.join('; ')}. ${grade.notTitle}: ${grade.not.join('; ')}.`,
		`**${grade.checkTitle}.** ${grade.check}`,
		`### ${fail.title}`,
		fail.types.map((x) => `- **${x.name}.** ${x.what} Ejemplo: ${x.example.toLowerCase()}. ${fail.labels.start}: ${x.start} ${fail.labels.end}: ${x.end} ${fail.labels.measure}: ${x.measure}.`).join('\n'),
		`#### ${fail.rateTitle}`,
		pairs(fail.rate),
		`#### ${fail.lossTitle}`,
		pairs(fail.loss),
		`### ${missions.title}`,
		missions.list.map((x) => `- **${x.name}** (${driverName(x.driver, 'es')}). ${x.text} ${missions.care}: ${x.care}`).join('\n'),
		`${missions.say[1]} ${missions.say[2]}`,
		pairs(missions.rules),
		`### ${test.title}`,
		test.stages.map((x) => `- **${x.name}.** ${x.items.join(' ')}`).join('\n'),
		test.limit,
		`#### ${test.runningTitle}`,
		pairs(test.running)
	].join('\n\n');
}

export function llmsIndex(o: string): string {
	const f = framework.es;
	return `# BEM Framework

> ${f.answer}

BEM significa Behavior, Experience, Meaning. Lo creó Javier Velásquez (Free to Play, Colombia), diseñador de juegos y de gamificación con más de ${CREDENTIALS.yearsExperience} años de práctica. El sitio está en español (/es) y en inglés (/en). Contenido revisado contra el BEM Brain el ${FRAMEWORK_REVIEWED_AT}.

Versión completa en un solo archivo: ${o}/llms-full.txt

## Framework

- [¿Qué es el framework BEM?](${o}/es/framework): definición, modelo GFR, espectro MCPFT, principios y los siete drivers.
- [Glosario BEM](${o}/es/framework/glossary): ${glossary.length} términos definidos desde el BEM Brain.
- [BEM frente a otros frameworks](${o}/es/framework/compare): ${compareOrder.map((s) => compareEntries[s].name.es).join(', ')}.
- [Ensayo: más allá de puntos e insignias](${o}/es/academy/manifesto): la arquitectura pedagógica de BEM.

## Guía de diseño

- [${guideIntro.es.title}](${o}/es/framework/guide): ${guideIntro.es.answer}
${guideOrder.map((s) => `- [${guide.es[s].title}](${o}/es/framework/guide/${s}): ${guide.es[s].desc}`).join('\n')}

## Gamificación por contexto

${domainOrder.map((s) => `- [${domainPages.es[s].title}](${o}/es/services/${s}): ${domainPages.es[s].desc}`).join('\n')}

## Juegos de aprendizaje

- [Hub de juegos](${o}/es/games): juegos de votación en vivo y Academia OMIE.
${liveGames.es.map((g) => `- [${g.title}](${o}/es/games/${g.slug}): ${g.premise}`).join('\n')}
- [Día 90](${o}/es/games/day-90): simulación jugable y gratuita. Con presupuesto para tres piezas se diseña un sistema de gamificación y se ve quién sigue ahí el día 90, sin premios.
- [Academia OMIE](${o}/es/games/omie-academy): curso gamificado de siete misiones.

## Trabajar con BEM

- [Servicios](${o}/es/services): diseño de sistemas, experiencias y talleres, proyectos de punta a punta y ciclos continuos.
- [Casos](${o}/es/cases)
- [Sobre Javier Velásquez](${o}/es/about)
- [Contacto](${o}/es/contact)

## Blog

${blogData.es.map((p) => `- [${p.title}](${o}/es/blog/${p.slug}): ${p.excerpt}`).join('\n')}
`;
}

export function llmsFull(o: string): string {
	const f = framework.es;
	const out: string[] = [];
	out.push(`# ${f.title}\n\nFuente: ${o}/es/framework · Revisado: ${FRAMEWORK_REVIEWED_AT}\n\n${f.answer}`);
	for (const s of f.sections) {
		out.push(`## ${s.q}\n\n${s.answer}${s.points ? '\n\n' + s.points.map((p) => `- **${p.term}:** ${p.text}`).join('\n') : ''}`);
	}
	out.push(`## ${f.driversTitle}\n\n${f.driversAnswer}`);
	for (const fam of ['lila', 'verde', 'naranja', 'rojo'] as const) {
		out.push(
			`### ${families[fam].es} (${families[fam].tension.es})\n\n` +
				driverEntries
					.filter((d) => d.family === fam)
					.map((d) => `- **${d.name.es}:** ${d.summary.es} Subarquetipos: ${d.archetypes.es}`)
					.join('\n')
		);
	}
	out.push(`## ${f.faqTitle}\n\n` + f.faq.map((q) => `### ${q.q}\n\n${q.a}`).join('\n\n'));

	out.push(
		`## ${fiveNots.es.title}\n\nFuente: video de Javier Velásquez en ${o}/es\n\n` +
			fiveNots.es.items.map((i) => `- **${i.name}:** ${i.text}`).join('\n')
	);
	out.push(
		`## Casos públicos leídos con BEM\n\n` +
			caseFiles
				.map(
					(c) =>
						`### ${c.name}: ${c.principle.es}\n\n${c.situation.es}\n\n**Lo que pasó:** ${c.happened.es}\n\n**Lectura BEM:** ${c.lens.es}\n\n**Otra forma de diseñarlo:** ${c.alternative.es}\n\nFuentes: ${c.sources.map((x) => `[${x.label}](${x.url})`).join(', ')}`
				)
				.join('\n\n')
	);
	out.push(
		`## Qué rompe cada driver\n\n` +
			driverEntries.map((d) => `- **${d.name.es}:** ${driverDetails[d.slug].design.es} ${driverDetails[d.slug].breaks.es}`).join('\n')
	);

	const fd = foundations.es;
	out.push(
		`## ${fd.def.q}\n\n${fd.def.answer}\n\n### ${fd.def.vs}\n\n${fd.def.vsText}\n\n` +
			fd.def.rows.map((r) => `- **${r[0]}:** ${fd.def.cols[0]}: ${r[1]}. ${fd.def.cols[1]}: ${r[2]}.`).join('\n')
	);
	out.push(
		`## ${fd.theory.q}\n\n${fd.theory.answer}\n\n` +
			theories
				.map((th) => `- **${th.name.es} (${th.by}):** ${th.links.map((l) => `${l.concept.es} → ${l.drivers.map((d) => drivers.find((x) => x.slug === d)?.name.es).join(', ')}`).join('; ')}`)
				.join('\n') +
			`\n\n${fd.theory.note}\n\nReferencias: ${theoryRefs.map((r) => (r.url ? `[${r.label}](${r.url})` : r.label)).join('; ')}`
	);
	out.push(`## ${fd.limits.q}\n\n${fd.limits.answer}\n\n` + fd.limits.points.map((p) => `- **${p.term}:** ${p.text}`).join('\n'));
	out.push(
		`## ${fd.levels.q}\n\n${fd.levels.answer}\n\n` +
			fd.levels.items.map((l, i) => `${i + 1}. **${l.name}.** ${l.cells.map((c, k) => `${fd.levels.label[k]}: ${c}`).join(' ')}`).join('\n')
	);

	out.push(`# ${guideIntro.es.title}\n\nFuente: ${o}/es/framework/guide · Revisado: ${GUIDE_REVIEWED_AT}\n\n${guideIntro.es.answer}\n\n${guideIntro.es.hyp}`);
	for (const s of guideOrder) {
		const g = guide.es[s];
		out.push(
			`## ${g.title}\n\nFuente: ${o}/es/framework/guide/${s}\n\n${g.answer}\n\n` +
				g.sections
					.map(
						(x) =>
							`### ${x.q}\n\n${x.body}` +
							(x.points ? '\n\n' + x.points.map((p) => `- **${p.term}:** ${p.text}`).join('\n') : '') +
							(x.table ? '\n\n' + x.table.rows.map((r) => `- **${r[0]}:** ${r.slice(1).map((c, i) => `${x.table!.head[i + 1]}: ${c}`).join('; ')}`).join('\n') : '')
					)
					.join('\n\n') +
				`\n\n### Lista de revisión\n\n${g.check.map((c) => `- ${c}`).join('\n')}\n\n` +
				g.faq.map((q) => `**${q.q}** ${q.a}`).join('\n\n') +
				(guideMeta[s].reading.length ? `\n\nReferencias: ${guideMeta[s].reading.map((r) => `[${r.label}](${r.url})`).join('; ')}` : '')
		);
	}

	out.push(`# Gamificación por contexto\n\nFuente: ${o}/es/services · Revisado: ${DOMAIN_REVIEWED_AT}`);
	for (const s of domainOrder) {
		const p = domainPages.es[s];
		out.push(
			`## ${p.title}\n\nFuente: ${o}/es/services/${s} · Revisado: ${domainReviewedAt(s)}\n\n${p.answer}${p.status ? `\n\n${p.status}` : ''}\n\n### ${p.choice.title}\n\n` +
				p.choice.options.map((x) => `- **${x.label}: ${x.head}.** ${x.text} ${x.do.join('. ')}.`).join('\n') +
				`\n\n### ${p.phasesTitle}\n\n${p.phases.map((x, i) => `${i + 1}. **${x.name}.** ${x.text}`).join('\n')}${s === 'formacion' ? courseText() : ''}\n\n### Errores que se repiten\n\n${p.avoid.map((x) => `- **${x.term}:** ${x.text}`).join('\n')}\n\n` +
				p.faq.map((q) => `**${q.q}** ${q.a}`).join('\n\n')
		);
	}

	out.push(
		`# BEM frente a otros frameworks\n\nFuente: ${o}/es/framework/compare\n\n` +
			compareOrder
				.map((k) => {
					const e = compareEntries[k];
					return `## ${e.name.es} (${e.author}, ${e.year})\n\n${e.core.es}\n\n- **Pregunta que responde:** ${e.question.es}\n- **Evidencia:** ${e.evidence.es}\n- **Lo que deja abierto:** ${e.missing.es}\n- **Aclaración:** ${e.myth.fact.es}\n- **Con BEM:** ${e.together.map((x) => x.es).join(' ')}\n\nFuentes: ${e.sources.map((x) => `[${x.label}](${x.url})`).join(', ')}`;
				})
				.join('\n\n') +
			`\n\n## BEM\n\n- **Pregunta que responde:** ${bemRow.question.es}\n- **Evidencia:** ${bemRow.evidenceShort.es}\n- **Límite:** ${bemRow.missing.es}`
	);

	out.push(`# Juegos de aprendizaje BEM\n\nFuente: ${o}/es/games`);
	for (const g of liveGames.es) {
		out.push(
			`## ${g.title}\n\nFuente: ${o}/es/games/${g.slug}\n\n${g.answer}\n\n` +
				`- Audiencia: ${g.audience}\n- Formato: ${g.format}\n- Duración: ${g.duration}\n${g.players ? `- Participantes: ${g.players}\n` : ''}- Idioma: ${g.language}\n\n` +
				`**Cómo se juega:**\n${g.loop.map((l, i) => `${i + 1}. ${l}`).join('\n')}\n\n` +
				`**Qué entrena:** ${g.trains}\n\n**Decisiones de diseño:**\n${g.design.map((d) => `- ${d}`).join('\n')}\n\n` +
				g.faq.map((q) => `**${q.q}** ${q.a}`).join('\n\n')
		);
	}
	const ac = academy.es;
	out.push(
		`## ${ac.title}\n\nFuente: ${o}/es/games/omie-academy\n\n${ac.answer}\n\n` +
			ac.worlds.map((w) => `${w.n}. **${w.title}.** ${w.objective}`).join('\n')
	);

	out.push(
		`# Glosario BEM\n\nFuente: ${o}/es/framework/glossary · Sincronizado: ${GLOSSARY_SYNCED_AT}\n\n` +
			glossary.map((g) => `- **${g.term}**${g.alt ? ` (${g.alt})` : ''}: ${g.definition}`).join('\n')
	);
	return out.join('\n\n') + '\n';
}
