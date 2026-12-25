/* ===== CÁMARA: FOTO → TEXTO → TRADUCCIÓN (archivo aparte) =====
   En index.html, antes del último </body>:  <script src="camara.js"></script>  */
(function () {
  // botón|título|tomar foto|galería|leyendo|elige textos|usar texto|sin texto|corrige|traducir|escuchar|copiar|otra foto|sin conexión o error
  const T = {
    es:"Cámara|Traducir con foto|Tomar foto|Elegir de galería|Buscando texto|Toca los cuadros para quitar o poner texto|Usar texto|No encontré texto. Acércate y busca buena luz|Corrige si hace falta|Traducir|Escuchar|Copiar|Otra foto|No se pudo. Revisa tu internet",
    en:"Camera|Translate a photo|Take photo|Choose from gallery|Looking for text|Tap the boxes to remove or add text|Use text|No text found. Get closer, with good light|Correct it if needed|Translate|Listen|Copy|New photo|It failed. Check your internet",
    fr:"Appareil photo|Traduire une photo|Prendre une photo|Choisir dans la galerie|Recherche du texte|Touchez les cadres pour retirer ou ajouter du texte|Utiliser le texte|Aucun texte. Approchez-vous, avec une bonne lumière|Corrigez si besoin|Traduire|Écouter|Copier|Autre photo|Échec. Vérifiez votre internet",
    de:"Kamera|Foto übersetzen|Foto aufnehmen|Aus Galerie wählen|Text wird gesucht|Felder antippen, um Text zu entfernen oder hinzuzufügen|Text verwenden|Kein Text. Näher herangehen, gutes Licht|Bei Bedarf korrigieren|Übersetzen|Anhören|Kopieren|Neues Foto|Fehlgeschlagen. Internet prüfen",
    ja:"カメラ|写真を翻訳|写真を撮る|ギャラリーから選ぶ|文字を探しています|枠をタップして文字を選びます|この文字を使う|文字がありません。明るい場所で近づいてください|必要なら修正してください|翻訳する|聞く|コピー|撮り直す|失敗しました。通信を確認してください",
    ko:"카메라|사진 번역|사진 찍기|갤러리에서 선택|글자 찾는 중|상자를 눌러 글자를 빼거나 넣으세요|글자 사용|글자가 없습니다. 밝은 곳에서 가까이 찍으세요|필요하면 고치세요|번역|듣기|복사|다시 찍기|실패했습니다. 인터넷을 확인하세요",
    hi:"कैमरा|फ़ोटो का अनुवाद|फ़ोटो लें|गैलरी से चुनें|पाठ खोजा जा रहा है|पाठ हटाने या जोड़ने के लिए बॉक्स दबाएँ|पाठ इस्तेमाल करें|कोई पाठ नहीं मिला। पास जाएँ, अच्छी रोशनी में|ज़रूरत हो तो सुधारें|अनुवाद करें|सुनें|कॉपी करें|नई फ़ोटो|नहीं हो सका। इंटरनेट जाँचें",
    "zh-CN":"相机|拍照翻译|拍照|从相册选择|正在识别文字|点击方框以删除或添加文字|使用文字|未发现文字。请靠近并保证光线充足|如需要请修改|翻译|收听|复制|重新拍照|失败。请检查网络",
    ru:"Камера|Перевод по фото|Сделать фото|Выбрать из галереи|Ищу текст|Нажимайте на рамки, чтобы убрать или добавить текст|Использовать текст|Текст не найден. Подойдите ближе, при хорошем свете|Исправьте при необходимости|Перевести|Слушать|Копировать|Новое фото|Не получилось. Проверьте интернет",
    pt:"Câmera|Traduzir uma foto|Tirar foto|Escolher da galeria|Procurando texto|Toque nos quadros para tirar ou pôr texto|Usar texto|Sem texto. Aproxime-se, com boa luz|Corrija se precisar|Traduzir|Ouvir|Copiar|Outra foto|Falhou. Verifique sua internet",
    it:"Fotocamera|Traduci una foto|Scatta foto|Scegli dalla galleria|Cerco il testo|Tocca i riquadri per togliere o aggiungere testo|Usa il testo|Nessun testo. Avvicinati, con buona luce|Correggi se serve|Traduci|Ascolta|Copia|Altra foto|Non riuscito. Controlla internet",
    ar:"الكاميرا|ترجمة صورة|التقط صورة|اختر من المعرض|جارٍ البحث عن نص|اضغط على المربعات لحذف النص أو إضافته|استخدم النص|لا يوجد نص. اقترب مع إضاءة جيدة|صحّح إذا لزم|ترجم|استمع|نسخ|صورة أخرى|تعذر ذلك. تحقق من الإنترنت",
    nl:"Camera|Foto vertalen|Foto maken|Kies uit galerij|Tekst zoeken|Tik op de kaders om tekst weg te halen of toe te voegen|Tekst gebruiken|Geen tekst. Kom dichterbij, met goed licht|Verbeter indien nodig|Vertalen|Luisteren|Kopiëren|Nieuwe foto|Mislukt. Controleer je internet",
    sv:"Kamera|Översätt ett foto|Ta foto|Välj från galleriet|Söker text|Tryck på rutorna för att ta bort eller lägga till text|Använd texten|Ingen text. Gå närmare, i bra ljus|Rätta vid behov|Översätt|Lyssna|Kopiera|Nytt foto|Det gick inte. Kontrollera internet",
    tr:"Kamera|Fotoğraf çevir|Fotoğraf çek|Galeriden seç|Metin aranıyor|Metin eklemek veya çıkarmak için kutulara dokunun|Metni kullan|Metin yok. Yaklaşın, iyi ışıkta|Gerekirse düzeltin|Çevir|Dinle|Kopyala|Yeni fotoğraf|Olmadı. İnternetinizi kontrol edin"
  };
  const BORRAR = {es:"Borrar",en:"Clear",fr:"Effacer",de:"Löschen",ja:"消去",ko:"지우기",hi:"मिटाएँ","zh-CN":"清除",ru:"Стереть",pt:"Apagar",it:"Cancella",ar:"مسح",nl:"Wissen",sv:"Rensa",tr:"Sil"};
  const OCR = {es:"spa",en:"eng",fr:"fra",de:"deu",ja:"jpn",ko:"kor",hi:"hin","zh-CN":"chi_sim",ru:"rus",pt:"por",it:"ita",ar:"ara",nl:"nld",sv:"swe",tr:"tur"};
  const CDN = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
  const $ = id => document.getElementById(id);
  const tx = () => (T[uiCode()] || T.en).split("|");
  let turno = 0;

  document.head.insertAdjacentHTML("beforeend", `<style>
#camBox{position:fixed;inset:0;z-index:150;display:none;overflow-y:auto;background:var(--bg);color:var(--ink)}
#camBox.open{display:block}
#camW{max-width:520px;margin:0 auto;padding:calc(10px + env(safe-area-inset-top)) 16px calc(24px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px}
#camW h3{font-size:19px;flex:1}
.camF{display:flex;align-items:center;gap:8px}
.camF select{flex:1;min-width:0;height:48px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-size:16px;padding:0 8px}
.camB{width:100%;min-height:56px;border-radius:18px;font-size:17px;font-weight:800;background:var(--pri);color:var(--on-pri)}
.camB.sec{background:var(--surface);color:var(--ink);border:1px solid var(--line)}
.camB.foto{min-height:120px;background:#FFBF00;color:#1A1200;font-size:21px}
#camFoto{position:relative;line-height:0;border-radius:16px;overflow:hidden}
#camFoto img{width:100%}
#camFoto button{position:absolute;border:2px solid #FFBF00;background:rgba(255,191,0,.3);border-radius:4px;padding:0}
#camFoto button.no{border:2px dashed #fff;background:rgba(0,0,0,.35)}
#camTexto,#camSal{width:100%;border-radius:18px;border:2px solid var(--line);background:var(--surface);color:var(--ink);padding:14px;font-size:19px;line-height:1.35;white-space:pre-wrap;overflow-wrap:anywhere}
#camTexto{min-height:120px;outline:0}
#camTexto:focus{border-color:#0f8f80}
#camSal{font-size:23px;font-weight:700}
.camR{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.camR .chip{justify-content:center;height:52px;padding:0 4px}
.camM{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}
.camM[hidden]{display:none}
.camM .chip{justify-content:center;height:50px;padding:0 6px}
#txModal .camM .chip{min-height:50px}
#camEstado{text-align:center;color:var(--mut);min-height:22px}
</style>`);
  document.body.insertAdjacentHTML("beforeend", `
<div id="camBox" role="dialog" aria-modal="true"><div id="camW">
  <div class="camF"><button type="button" class="icon-btn" id="camVolver"></button><h3 id="camTit"></h3></div>
  <div class="camF"><select id="camDe"></select><button type="button" class="tx-swap" id="camCambia">⇄</button><select id="camA"></select></div>
  <button type="button" class="camB foto" id="camTomar"></button>
  <button type="button" class="camB sec" id="camGaleria"></button>
  <input type="file" id="camIn" accept="image/*" capture="environment" hidden>
  <input type="file" id="camIn2" accept="image/*" hidden>
  <div id="camFoto" hidden></div>
  <div id="camEstado" aria-live="polite"></div>
  <button type="button" class="camB" id="camUsar" hidden></button>
  <textarea id="camTexto" hidden></textarea>
  <div class="camM" id="camAcc1" hidden><button type="button" class="chip" id="camCopiar1"></button><button type="button" class="chip" id="camBorrar"></button><button type="button" class="chip" id="camExp1">🔁 Express</button><button type="button" class="chip" id="camMaya1">🌿 Maya</button></div>
  <button type="button" class="camB" id="camTrad" hidden></button>
  <div id="camSal" dir="auto" hidden></div>
  <small class="camAviso" id="camAviso" hidden></small>
  <div class="camR" id="camAcc" hidden><button type="button" class="chip" id="camOir"></button><button type="button" class="chip" id="camCopiar"></button><button type="button" class="chip tx-wa" id="camWa">💬 WhatsApp</button><button type="button" class="chip" id="camExp2">🔁 Express</button><button type="button" class="chip" id="camMaya2" style="grid-column:span 2">🌿 Maya</button></div>
</div></div>`);
  const boton = document.createElement("button");
  boton.type = "button"; boton.className = "chip"; boton.id = "camAbrir";
  boton.style.cssText = "grid-column:1/-1;background:#FFBF00;color:#1A1200;font-weight:800";
  document.querySelector("#txModal .tx-row-mic").appendChild(boton);
  const rotulo = () => { boton.textContent = "📷 " + (T[txUI()] || T.en).split("|")[0]; };
  [[document.documentElement, "lang"], [$("txModal"), "dir"], [$("txModal"), "class"]].forEach(([el, a]) =>
    new MutationObserver(rotulo).observe(el, { attributes: true, attributeFilter: [a] }));
  rotulo();

  const ocultar = ids => ids.forEach(i => $(i).hidden = true);
  function limpiar() {
    turno++;
    ocultar(["camFoto","camUsar","camTexto","camTrad","camSal","camAviso","camAcc","camAcc1"]);
    $("camEstado").textContent = "";
  }
  function abrir() {
    const t = tx(), c = uiCode();
    $("camBox").dir = c === "ar" ? "rtl" : "ltr";
    $("camVolver").textContent = (c === "ar" ? "→ " : "← ") + ({es:"Volver",en:"Back",fr:"Retour",de:"Zurück",ja:"戻る",ko:"뒤로",hi:"वापस","zh-CN":"返回",ru:"Назад",pt:"Voltar",it:"Indietro",ar:"رجوع",nl:"Terug",sv:"Tillbaka",tr:"Geri"}[c] || "Back");
    $("camTit").textContent = "📷 " + t[1];
    $("camTomar").textContent = "📷 " + t[2]; $("camGaleria").textContent = "🖼️ " + t[3];
    $("camUsar").textContent = t[6] + " ↓"; $("camTrad").textContent = t[9] + " →";
    $("camOir").textContent = "🔊 " + t[10]; $("camCopiar").textContent = $("camCopiar1").textContent = "📋 " + t[11];
    $("camBorrar").textContent = "🗑️ " + (BORRAR[c] || BORRAR.en);
    const todos = mainLanguages.concat(otherLanguages.filter(l => l.code !== "yua"));
    [$("camDe"), $("camA")].forEach(s => { s.textContent = ""; todos.forEach(l => s.add(new Option(l.flag + " " + l.name, l.code))); });
    // letreros en español → idioma del turista (si el turista es hispano: inglés → español)
    const turista = touristLang && !["es","yua"].includes(touristLang.code) ? touristLang.code : null;
    $("camDe").value = turista ? "es" : "en"; $("camA").value = turista || "es";
    limpiar(); $("camBox").classList.add("open");
    history.pushState({ tx: "cam" }, "");
  }
  window.addEventListener("popstate", () => { turno++; $("camBox").classList.remove("open"); });

  const cargarMotor = () => window.Tesseract ? Promise.resolve() : new Promise((ok, mal) => {
    const s = document.createElement("script"); s.src = CDN;
    s.onload = ok; s.onerror = () => { s.remove(); mal(); };
    document.head.appendChild(s);
  });
  const reducir = archivo => new Promise((ok, mal) => {
    const img = new Image(), url = URL.createObjectURL(archivo);
    img.onload = () => {
      const k = Math.min(1, 1800 / Math.max(img.width, img.height)), c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); ok(c);
    };
    img.onerror = mal; img.src = url;
  });
  // descarta lo que salga de dibujos y adornos
  const util = l => l.confidence >= 55 && /[\p{L}\p{N}]{2,}/u.test(l.text);

  async function leer(archivo) {
    if (!archivo) return;
    limpiar();
    const mio = turno, t = tx();
    let w;
    try {
      const lienzo = await reducir(archivo);
      if (mio !== turno) return;
      const img = new Image(); img.src = lienzo.toDataURL("image/jpeg", .9);
      $("camFoto").replaceChildren(img); $("camFoto").hidden = false;
      $("camEstado").textContent = t[4] + "…";
      await cargarMotor();
      w = await Tesseract.createWorker(OCR[$("camDe").value] || "spa", 1, {
        logger: m => { if (mio === turno && m.status === "recognizing text") $("camEstado").textContent = t[4] + "… " + Math.round(m.progress * 100) + "%"; }
      });
      let { data } = await w.recognize(lienzo);
      if (!data.lines.some(util)) { await w.setParameters({ tessedit_pageseg_mode: "11" }); data = (await w.recognize(lienzo)).data; }
      if (mio !== turno) return;
      const lineas = data.lines.filter(util);
      lineas.forEach(l => {
        const b = document.createElement("button"); b.type = "button";
        b.dataset.texto = l.text.trim(); b.setAttribute("aria-label", l.text.trim()); b.setAttribute("aria-pressed", "true");
        const p = (v, total) => (100 * v / total) + "%";
        b.style.left = p(l.bbox.x0, lienzo.width); b.style.top = p(l.bbox.y0, lienzo.height);
        b.style.width = p(l.bbox.x1 - l.bbox.x0, lienzo.width); b.style.height = p(l.bbox.y1 - l.bbox.y0, lienzo.height);
        b.onclick = () => b.setAttribute("aria-pressed", String(!b.classList.toggle("no")));
        $("camFoto").appendChild(b);
      });
      $("camEstado").textContent = lineas.length ? t[5] : t[7];
      $("camUsar").hidden = !lineas.length;
    } catch (e) {
      if (mio === turno) $("camEstado").textContent = t[13];
    } finally { if (w) w.terminate(); }
  }

  boton.onclick = abrir;
  $("camVolver").onclick = () => history.back();
  $("camTomar").onclick = () => $("camIn").click();
  $("camGaleria").onclick = () => $("camIn2").click();
  ["camIn","camIn2"].forEach(id => $(id).onchange = e => { leer(e.target.files[0]); e.target.value = ""; });
  $("camDe").onchange = $("camA").onchange = limpiar;
  $("camCambia").onclick = () => { const a = $("camDe").value; $("camDe").value = $("camA").value; $("camA").value = a; limpiar(); };
  $("camUsar").onclick = () => {
    $("camTexto").value = [...$("camFoto").querySelectorAll("button:not(.no)")].map(b => b.dataset.texto).join("\n");
    $("camTexto").hidden = $("camTrad").hidden = $("camAcc1").hidden = false;
    $("camEstado").textContent = tx()[8];
    $("camTexto").scrollIntoView({ behavior: "smooth", block: "center" });
  };
  $("camTexto").oninput = () => ocultar(["camSal","camAviso","camAcc"]);
  $("camTrad").onclick = async () => {
    const texto = $("camTexto").value.trim(), de = $("camDe").value, a = $("camA").value, mio = turno;
    if (!texto) return;
    $("camTrad").disabled = true;
    try {
      const k = localLookup(texto, de);
      const r = (k && (a === "es" ? k : entryFor(k)[a])) || await tr(texto, de, a);
      if (mio !== turno) return;
      $("camSal").textContent = r;
      $("camAviso").textContent = (document.querySelector("#txOut + .leyenda") || {}).textContent || "";
      $("camSal").hidden = $("camAviso").hidden = $("camAcc").hidden = false;
      $("camEstado").textContent = "";
      $("camSal").scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (e) { $("camEstado").textContent = tx()[13]; }
    finally { $("camTrad").disabled = false; }
  };
  $("camOir").onclick = () => speak($("camSal").textContent, LOCALE[$("camA").value] || "es-MX");
  const copiar = texto => {
    if (!texto.trim()) return;
    const listo = () => toast(txT("copied"));
    navigator.clipboard ? navigator.clipboard.writeText(texto).then(listo).catch(() => fallbackCopy(texto, listo)) : fallbackCopy(texto, listo);
  };
  const idiomaDe = codigo => mainLanguages.concat(otherLanguages).find(l => l.code === codigo);
  // pasa el texto al traductor exprés
  function aExpress(texto, de, a) {
    if (!texto.trim()) return;
    txSrc = idiomaDe(de); txDst = idiomaDe(a);
    $("txIn").value = texto; txSet(""); txShow();
    history.back();
  }
  // pasa el texto a la traducción maya (cierra cámara y exprés)
  function aMaya(texto, de) {
    if (!texto.trim()) return;
    window.addEventListener("popstate", () => {
      if (!touristLang) selectLanguage(idiomaDe(de));
      setInputLang(idiomaDe(de));
      $("screenHome").classList.remove("active"); $("screenResult").classList.remove("active");
      $("screenCapture").classList.add("active");
      $("inputText").value = texto;
      doTranslate();
    }, { once: true });
    history.go(-2);
  }
  $("camCopiar").onclick = () => copiar($("camSal").textContent);
  $("camCopiar1").onclick = () => copiar($("camTexto").value);
  $("camBorrar").onclick = () => { $("camTexto").value = ""; ocultar(["camSal","camAviso","camAcc"]); $("camTexto").focus(); };
  $("camExp1").onclick = () => aExpress($("camTexto").value, $("camDe").value, $("camA").value);
  $("camExp2").onclick = () => aExpress($("camSal").textContent, $("camA").value, $("camDe").value);
  $("camMaya1").onclick = () => aMaya($("camTexto").value, $("camDe").value);
  $("camMaya2").onclick = () => aMaya($("camSal").textContent, $("camA").value);

  // copiar y borrar en lo que se escribe o se habla (pantalla maya y exprés)
  const filas = [["inputText", document.querySelector("#screenCapture .input-card"), () => uiCode()], ["txIn", document.querySelector("#txModal .tx-row-mic"), () => txUI()]].map(([id, ancla, cod]) => {
    const f = document.createElement("div"), c = document.createElement("button"), x = document.createElement("button");
    f.className = "camM"; c.type = x.type = "button"; c.className = x.className = "chip"; f.append(c, x);
    id === "txIn" ? ancla.before(f) : ancla.after(f);
    c.onclick = () => copiar($(id).value);
    x.onclick = () => { $(id).value = ""; $(id).dispatchEvent(new Event("input", { bubbles: true })); if (id === "txIn") txSet(""); };
    return () => { const k = cod(); c.textContent = "📋 " + (T[k] || T.en).split("|")[11]; x.textContent = "🗑️ " + (BORRAR[k] || BORRAR.en); };
  });
  const rotular = () => filas.forEach(f => f());
  [[document.documentElement, "lang"], [$("txModal"), "dir"]].forEach(([el, a]) =>
    new MutationObserver(rotular).observe(el, { attributes: true, attributeFilter: [a] }));
  rotular();
  $("camWa").onclick = () => window.open("https://wa.me/?text=" + encodeURIComponent($("camSal").textContent), "_blank");
})();
