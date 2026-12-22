/* Sesión del panel /admin y del facilitador de talleres.
   La cookie lleva el correo, la fecha de vencimiento y una firma. Antes llevaba
   sólo el correo: cualquiera que lo conociera podía escribirla a mano y entrar.
   La firma usa un secreto que sólo existe en el servidor. Quien la lee debe
   seguir comprobando en la base que el correo es superusuario. */
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { Cookies } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';

const NAME = 'super_user_email';
const WEEK = 60 * 60 * 24 * 7;

function secret(): string | null {
	const s = env.ADMIN_SESSION_SECRET || env.SUPABASE_SERVICE_ROLE_KEY || '';
	if (s) return s;
	if (dev) return 'solo-para-desarrollo-local';
	console.error('[admin] falta ADMIN_SESSION_SECRET: no se puede firmar la sesión');
	return null;
}

const sign = (payload: string, key: string) => createHmac('sha256', key).update(`admin:${payload}`).digest('base64url');

/** Abre la sesión. Devuelve false si el servidor no tiene con qué firmar. */
export function setAdminSession(cookies: Cookies, email: string): boolean {
	const key = secret();
	if (!key) return false;
	const payload = `${Buffer.from(email).toString('base64url')}.${Math.floor(Date.now() / 1000) + WEEK}`;
	cookies.set(NAME, `${payload}.${sign(payload, key)}`, {
		path: '/',
		maxAge: WEEK,
		httpOnly: true,
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production'
	});
	return true;
}

/** Correo de la sesión, o null si la cookie falta, venció o no la firmó este servidor. */
export function readAdminSession(cookies: Cookies): string | null {
	const [mail, exp, mac] = (cookies.get(NAME) ?? '').split('.');
	const key = mac ? secret() : null;
	if (!key) return null;
	const good = Buffer.from(sign(`${mail}.${exp}`, key));
	const got = Buffer.from(mac);
	if (good.length !== got.length || !timingSafeEqual(good, got)) return null;
	if (Number(exp) * 1000 < Date.now()) return null;
	return Buffer.from(mail, 'base64url').toString('utf8');
}

export function clearAdminSession(cookies: Cookies) {
	cookies.delete(NAME, { path: '/' });
}
