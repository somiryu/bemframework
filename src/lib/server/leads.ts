/* =========================================================================
   Captura de leads del formulario de contacto
   =========================================================================
   Cada solicitud se guarda en la tabla contact_leads y se lee en /admin,
   pestaña «Contactos». En desarrollo también queda en data/leads.json; en
   Netlify el disco es de sólo lectura, así que ese respaldo no existe.

   Además avisa por correo. A la persona sólo se le dice «recibido» si la
   solicitud quedó en la base o si el correo salió de verdad: el modo
   simulación del mailer no cuenta como envío.
   ========================================================================= */

import fs from 'fs';
import path from 'path';
import { db } from './db';
import { sendNewsletter } from './mailer';

export interface Lead {
	id?: string;
	name: string;
	email: string;
	company: string | null;
	domain: string | null;
	message: string;
	lang: string;
	created_at: string;
	source: 'db' | 'local';
}

const LOCAL_DB_PATH = path.resolve('data/leads.json');
const NOTIFY_TO = (process.env.CONTACT_NOTIFY_EMAIL || 'javier@f2p.co').trim();

function ensureLocalDb() {
	const dir = path.dirname(LOCAL_DB_PATH);
	if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
	if (!fs.existsSync(LOCAL_DB_PATH)) fs.writeFileSync(LOCAL_DB_PATH, '[]', 'utf-8');
}

function readLocal(): Lead[] {
	if (!fs.existsSync(LOCAL_DB_PATH)) return [];
	try {
		return JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf-8')) as Lead[];
	} catch (err) {
		console.error('[leads] no se pudo leer el respaldo local:', err);
		return [];
	}
}

function appendLocal(lead: Lead): boolean {
	try {
		ensureLocalDb();
		const all = readLocal();
		all.unshift(lead);
		fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(all, null, 2), 'utf-8');
		return true;
	} catch (err) {
		console.error('[leads] no se pudo escribir el respaldo local:', err);
		return false;
	}
}

function escapeHtml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function buildNotification(lead: Lead): string {
	const row = (label: string, value: string) =>
		`<tr>
			<td style="padding:6px 14px 6px 0;color:#757b84;font:600 12px/1.5 monospace;text-transform:uppercase;letter-spacing:.08em;vertical-align:top;white-space:nowrap">${label}</td>
			<td style="padding:6px 0;color:#14171b;font:400 15px/1.6 Georgia,serif">${value}</td>
		</tr>`;

	return `
<div style="max-width:640px;margin:0 auto;font-family:Georgia,serif">
	<p style="font:600 12px/1 monospace;letter-spacing:.14em;text-transform:uppercase;color:#c0502a;margin:0 0 8px">
		Nueva solicitud de diagnóstico
	</p>
	<h1 style="font:700 26px/1.15 Helvetica,Arial,sans-serif;letter-spacing:-.02em;color:#14171b;margin:0 0 20px">
		${escapeHtml(lead.name)}${lead.company ? ` · ${escapeHtml(lead.company)}` : ''}
	</h1>
	<table style="width:100%;border-collapse:collapse;border-top:1px solid #d6d4ce">
		${row('Email', `<a href="mailto:${escapeHtml(lead.email)}" style="color:#c0502a">${escapeHtml(lead.email)}</a>`)}
		${lead.company ? row('Empresa', escapeHtml(lead.company)) : ''}
		${lead.domain ? row('Dominio', escapeHtml(lead.domain)) : ''}
		${row('Idioma', escapeHtml(lead.lang))}
		${row('Recibido', new Date(lead.created_at).toLocaleString('es-CO'))}
	</table>
	<p style="font:600 12px/1 monospace;letter-spacing:.12em;text-transform:uppercase;color:#757b84;margin:28px 0 8px">
		Situación
	</p>
	<div style="padding:16px 18px;background:#efeeea;border-left:3px solid #c0502a;font:400 15px/1.7 Georgia,serif;color:#14171b;white-space:pre-wrap">${escapeHtml(lead.message)}</div>
</div>`;
}

/**
 * Guarda una solicitud de contacto y notifica por correo.
 * El resultado sólo es `false` si no se pudo persistir en ningún sitio.
 */
export async function createLead(input: {
	name: string;
	email: string;
	company?: string | null;
	domain?: string | null;
	message: string;
	lang: string;
}): Promise<{ success: boolean; stored: 'db' | 'local' | 'mail' | 'none' }> {
	const lead: Lead = {
		name: input.name.trim(),
		email: input.email.trim().toLowerCase(),
		company: input.company?.trim() || null,
		domain: input.domain?.trim() || null,
		message: input.message.trim(),
		lang: input.lang,
		created_at: new Date().toISOString(),
		source: 'local'
	};

	let stored: 'db' | 'local' | 'mail' | 'none' = 'none';

	// 1. Base de datos
	try {
		const { data, error } = await db
			.from('contact_leads')
			.insert([
				{
					name: lead.name,
					email: lead.email,
					company: lead.company,
					domain: lead.domain,
					message: lead.message,
					lang: lead.lang
				}
			])
			.select()
			.single();

		if (!error && data) {
			lead.id = data.id;
			lead.source = 'db';
			stored = 'db';
		} else {
			console.error('[leads] la base no guardó la solicitud:', error?.message ?? 'sin datos');
		}
	} catch (err) {
		console.error('[leads] la base no respondió:', err);
	}

	// 2. Respaldo local — sólo si la base falló
	if (stored === 'none' && appendLocal(lead)) stored = 'local';

	// 3. Notificación — nunca debe tumbar la petición
	try {
		const mail = await sendNewsletter({
			to: [NOTIFY_TO],
			subject: `[BEM] ${lead.name}${lead.company ? ` · ${lead.company}` : ''}`,
			htmlContent: buildNotification(lead)
		});
		if (mail.success && !mail.isSimulation && stored === 'none') stored = 'mail';
		if (!mail.success) console.error('[leads] el aviso por correo no salió:', mail.message);
	} catch (err) {
		console.error('[leads] no se pudo enviar la notificación:', err);
	}

	return { success: stored !== 'none', stored };
}

/** Solicitudes recibidas, de la más reciente a la más antigua. Sólo para /admin. */
export async function getLeads(): Promise<Lead[]> {
	const { data, error } = await db.from('contact_leads').select('*').order('created_at', { ascending: false });
	if (error) console.error('[leads] no se pudieron leer las solicitudes:', error.message);
	const saved = ((data as Lead[] | null) ?? []).map((l) => ({ ...l, source: 'db' as const }));
	return [...saved, ...readLocal().filter((l) => l.source === 'local')].sort(
		(a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
	);
}
