// Odblokowanie dźwięku: przeglądarka wpuszcza go dopiero po dotknięciu. Kontekst budzi pierwszy gest, a gra nie czeka na jego gotowość.
export function odblokuj(nowyKontekst, gotowe = () => {}, okno = window) {
  let ctx = null; const typy = ['pointerup', 'touchend', 'keydown', 'click'];
  const gest = async () => { try { if (!ctx) { try { if (okno.navigator.audioSession) okno.navigator.audioSession.type = 'playback'; } catch { /* iPhone: gra mimo przełącznika ciszy */ } ctx = nowyKontekst(); } if (ctx.state !== 'running') await ctx.resume(); if (ctx.state !== 'running') return; const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, ctx.sampleRate); s.connect(ctx.destination); s.start(); typy.forEach((t) => okno.removeEventListener(t, gest, true)); gotowe(ctx); } catch { /* następny gest spróbuje ponownie */ } };
  typy.forEach((t) => okno.addEventListener(t, gest, true));
  okno.document.addEventListener('visibilitychange', () => { if (!okno.document.hidden && ctx && ctx.state === 'interrupted') typy.forEach((t) => okno.addEventListener(t, gest, true)); }); // rozmowa telefoniczna na iPhonie
  return () => ctx;
}
