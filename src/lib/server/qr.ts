import QRCode from 'qrcode';

/** QR en SVG (tinta sobre papel) para el enlace corto de una sala. */
export function salaJoinUrl(origin: string, code: string) {
	return `${origin}/${code.toLowerCase()}`;
}

/** `light`: BEM ink on white (EPC); otherwise the dark workshops' ink on paper. */
export async function qrSvg(text: string, light = false) {
	return QRCode.toString(text, {
		type: 'svg',
		margin: 0,
		errorCorrectionLevel: 'M',
		color: light ? { dark: '#2A2540', light: '#FFFFFF' } : { dark: '#0b1011', light: '#ece6d6' }
	});
}
