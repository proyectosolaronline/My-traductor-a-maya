/* Groserías: no se traducen, salen como **** */
(function () {
  const MALAS = /^(verga\p{L}*|vergazo\p{L}*|ching\p{L}+|pendej\p{L}*|pinches?|culer[oa]s?|culos?|cabr[oó]n\p{L}*|put[oa]s?|putazos?|putiza|mamadas?|mam[oó]n(es)?|jot[oa]s?|fuck\p{L}*|motherfuck\p{L}*|shit\p{L}*|bitch\p{L}*|assholes?)$/iu;
  const original = window.tr;
  if (!original) return;
  window.tr = async function (text, from, to) {
    if (from === to) return text;
    const marcado = String(text).replace(/[\p{L}\p{M}*]+/gu,
      p => (p.includes("*") || MALAS.test(p)) ? "\u0001" : p);
    if (!marcado.includes("\u0001")) return original(text, from, to);
    const partes = [];
    for (const trozo of marcado.split("\u0001")) {
      const t = trozo.trim();
      partes.push(/\p{L}|\p{N}/u.test(t) ? await original(t, from, to) : t);
    }
    return partes.join(" **** ").replace(/\s+/g, " ").replace(/ ([.,!?;:])/g, "$1").trim();
  };
})();
