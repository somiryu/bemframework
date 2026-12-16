/** Duración de la cuenta regresiva previa a la revelación (la misma de Sala de Crisis). */
export const REVEAL_MS = 3200;

/** Segundos que faltan para terminar la cuenta regresiva, dado lo que lleva la etapa. */
export const delayFrom = (elapsedMs: number) => Math.max(0, (REVEAL_MS - elapsedMs) / 1000);
