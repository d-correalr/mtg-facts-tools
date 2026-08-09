const translations = {
  es: {
    heroKicker: "UNA HERRAMIENTA GRATUITA DE MTG_FACTS", heroTitle: "Construye una primera versión jugable de tu deck de prerelease.", heroCopy: "Introduce tu curva, criaturas y símbolos de color. Recibirás una base de tierras y alertas prácticas para revisar tus 40 cartas.", heroAction: "Calcular mi deck",
    plannerKicker: "PRERELEASE DE 40 CARTAS", plannerTitle: "Deck Planner", plannerNote: "Una guía inicial, no una orden de Gandalf.", profileLegend: "1. Perfil del deck", strategyLabel: "Plan principal", strategyAggressive: "Agresivo", strategyBalanced: "Equilibrado", strategyValue: "Valor / juego largo", creaturesLabel: "Criaturas", interactionLabel: "Removal / interacción", subsetHelp: "Estas cantidades ya deben estar incluidas en la curva.",
    curveLegend: "2. Curva de maná", curveHelp: "Cantidad de hechizos por valor de maná.", colorsLegend: "3. Demanda de colores", colorsHelp: "Cuenta los símbolos de color en los costes de tus hechizos, no las cartas.", fixersLabel: "Tierras dobles o tierras que fijan color", resetAction: "Restablecer", calculateAction: "Calcular deck",
    resultsKicker: "PRIMER BORRADOR", resultsTitle: "Tu recomendación", landsMetric: "tierras", spellsMetric: "hechizos", averageMetric: "coste medio", curveChartTitle: "Curva introducida", sourcesTitle: "Punto de partida para tierras", sourcesHelp: "Las tierras dobles cuentan como fuentes para cada color que producen. Ajusta después de revisar costes dobles y cartas tempranas.", checksTitle: "Revisión rápida", copyAction: "Copiar resumen", copiedAction: "Resumen copiado",
    principlesKicker: "ANTES DE ENFUNDAR", principlesTitle: "Tres recordatorios que ninguna calculadora debe olvidar", principleOneTitle: "Juega tus mejores cartas", principleOneCopy: "La sinergia no rescata un deck lleno de cartas débiles.", principleTwoTitle: "Afecta la mesa temprano", principleTwoCopy: "Los turnos dos y tres importan incluso en Sealed.", principleThreeTitle: "La base cambia con los costes", principleThreeCopy: "Una carta de doble color temprano exige más fuentes que un splash tardío.",
    supportKicker: "HECHO PARA JUGADORES", supportTitle: "La herramienta siempre será gratuita.", supportCopy: "Si te ayudó, comparte tu curva y cuéntanos qué carta te sorprendió en el prerelease.", supportAction: "Apoyar MTG_Facts", creatorAction: "Ver más guías", affiliateAction: "Buscar cartas", legalCopy: "MTG_Facts es contenido fan no oficial permitido bajo la Política de Fan Content. No está aprobado ni respaldado por Wizards. Esta herramienta no utiliza logos ni ilustraciones de cartas.",
    colors: { W: "Blanco", U: "Azul", B: "Negro", R: "Rojo", G: "Verde" }, fixers: "fijadoras", exact: "La suma da 40 cartas.", addCards: n => `Te faltan ${n} cartas para llegar a 40.`, cutCards: n => `Debes cortar ${n} cartas para volver a 40.`, creaturesLow: "Tienes pocas criaturas para este plan; revisa si puedes llegar al rango recomendado.", creaturesHigh: "Tu número de criaturas es alto: confirma que todavía tienes interacción suficiente.", creaturesGood: "La cantidad de criaturas está dentro de un rango razonable.", earlyLow: "La curva tiene pocos hechizos de coste dos y tres; podrías empezar demasiado lento.", earlyGood: "Tienes una base saludable de jugadas para los turnos dos y tres.", topHeavy: "Tu top end es pesado. Prioriza ramp o considera una tierra adicional.", interactionLow: "La interacción parece escasa; busca removal, trucos o respuestas flexibles.", interactionGood: "La cantidad de interacción es un buen punto de partida.", tooManyColors: "Estás usando más de dos colores con poca fijación. Revisa si el splash realmente compensa.", noColors: "Añade los símbolos de color para calcular la base de maná.", copyTemplate: ({lands, spells, average, sources}) => `MTG_Facts · Deck de prerelease\n${lands} tierras · ${spells} hechizos · coste medio ${average}\nFuentes sugeridas: ${sources}`
  },
  en: {
    heroKicker: "A FREE TOOL BY MTG_FACTS", heroTitle: "Build a playable first draft of your prerelease deck.", heroCopy: "Enter your curve, creatures, and colored mana symbols. You will get a starting mana base and practical checks for your 40 cards.", heroAction: "Plan my deck",
    plannerKicker: "40-CARD PRERELEASE", plannerTitle: "Deck Planner", plannerNote: "A starting point, not an order from Gandalf.", profileLegend: "1. Deck profile", strategyLabel: "Main plan", strategyAggressive: "Aggressive", strategyBalanced: "Balanced", strategyValue: "Value / long game", creaturesLabel: "Creatures", interactionLabel: "Removal / interaction", subsetHelp: "These counts should already be included in the curve.",
    curveLegend: "2. Mana curve", curveHelp: "Number of spells at each mana value.", colorsLegend: "3. Color demand", colorsHelp: "Count colored symbols in your spells' costs, not the number of cards.", fixersLabel: "Dual lands or color-fixing lands", resetAction: "Reset", calculateAction: "Calculate deck",
    resultsKicker: "FIRST DRAFT", resultsTitle: "Your recommendation", landsMetric: "lands", spellsMetric: "spells", averageMetric: "average MV", curveChartTitle: "Entered curve", sourcesTitle: "Starting land split", sourcesHelp: "Dual lands count as sources for every color they produce. Adjust after checking early plays and double-colored costs.", checksTitle: "Quick review", copyAction: "Copy summary", copiedAction: "Summary copied",
    principlesKicker: "BEFORE YOU SLEEVE", principlesTitle: "Three reminders no calculator should forget", principleOneTitle: "Play your strongest cards", principleOneCopy: "Synergy will not rescue a deck full of weak cards.", principleTwoTitle: "Affect the board early", principleTwoCopy: "Turns two and three still matter in Sealed.", principleThreeTitle: "Costs shape the mana base", principleThreeCopy: "An early double-colored card needs more sources than a late splash.",
    supportKicker: "BUILT FOR PLAYERS", supportTitle: "This tool will always be free.", supportCopy: "If it helped, share your curve and tell us which prerelease card surprised you.", supportAction: "Support MTG_Facts", creatorAction: "Watch more guides", affiliateAction: "Find cards", legalCopy: "MTG_Facts is unofficial Fan Content permitted under the Fan Content Policy. Not approved or endorsed by Wizards. This tool does not use card art or official logos.",
    colors: { W: "White", U: "Blue", B: "Black", R: "Red", G: "Green" }, fixers: "fixing lands", exact: "Your deck adds up to 40 cards.", addCards: n => `Add ${n} cards to reach 40.`, cutCards: n => `Cut ${n} cards to return to 40.`, creaturesLow: "Your creature count is low for this plan; see if you can reach the recommended range.", creaturesHigh: "Your creature count is high. Make sure you still have enough interaction.", creaturesGood: "Your creature count is within a reasonable range.", earlyLow: "You have few two- and three-mana plays, so your deck may start too slowly.", earlyGood: "You have a healthy number of plays for turns two and three.", topHeavy: "Your top end is heavy. Prioritize ramp or consider another land.", interactionLow: "Interaction looks light. Look for removal, tricks, or flexible answers.", interactionGood: "Your interaction count is a solid starting point.", tooManyColors: "You are playing more than two colors with little fixing. Make sure the splash is worth it.", noColors: "Add colored mana symbols to calculate the mana base.", copyTemplate: ({lands, spells, average, sources}) => `MTG_Facts · Prerelease deck\n${lands} lands · ${spells} spells · average MV ${average}\nSuggested sources: ${sources}`
  }
};

const form = document.getElementById("deck-form");
const config = window.MTG_FACTS_CONFIG || {};
let language = localStorage.getItem("mtg-facts-language") || "es";
const numberValue = id => Math.max(0, Number.parseInt(document.getElementById(id).value, 10) || 0);

function setLanguage(nextLanguage) {
  language = nextLanguage;
  localStorage.setItem("mtg-facts-language", language);
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const value = translations[language][element.dataset.i18n];
    if (typeof value === "string") element.textContent = value;
  });
  document.querySelectorAll("[data-lang]").forEach(button => {
    const active = button.dataset.lang === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderSupportLinks();
  calculate();
}

function recommendedLands(curve, strategy) {
  const spells = curve.reduce((sum, value) => sum + value, 0);
  const weighted = curve.reduce((sum, value, index) => sum + value * [1, 2, 3, 4, 5, 6.5][index], 0);
  const average = spells ? weighted / spells : 0;
  if (strategy === "aggressive" && average > 0 && average <= 2.45 && curve[5] <= 1) return 16;
  if (strategy === "value" || average >= 3.45 || curve[4] + curve[5] >= 6) return 18;
  return 17;
}

function allocateBasics(slots, pips) {
  const active = Object.entries(pips).filter(([, value]) => value > 0);
  const total = active.reduce((sum, [, value]) => sum + value, 0);
  if (!total || slots <= 0) return {};
  const rows = active.map(([color, value]) => {
    const raw = slots * value / total;
    return { color, count: Math.floor(raw), remainder: raw - Math.floor(raw) };
  });
  let assigned = rows.reduce((sum, row) => sum + row.count, 0);
  rows.sort((a, b) => b.remainder - a.remainder);
  for (let index = 0; assigned < slots; index = (index + 1) % rows.length) { rows[index].count += 1; assigned += 1; }
  return Object.fromEntries(rows.map(row => [row.color, row.count]));
}

function renderCurve(curve) {
  const chart = document.getElementById("curve-chart");
  const max = Math.max(...curve, 1);
  chart.replaceChildren(...curve.map((value, index) => {
    const wrapper = document.createElement("div"); wrapper.className = "curve-bar";
    const visual = document.createElement("div");
    const number = document.createElement("strong"); number.textContent = value;
    const bar = document.createElement("i"); bar.style.height = `${Math.max(value ? 8 : 2, value / max * 126)}px`;
    const label = document.createElement("span"); label.textContent = index === 5 ? "6+" : String(index + 1);
    visual.append(number, bar); wrapper.append(visual, label); return wrapper;
  }));
}

function recommendation(text, warning = false) {
  const item = document.createElement("li"); item.textContent = text;
  if (warning) item.className = "warning";
  return item;
}

function calculate() {
  const t = translations[language];
  const curve = [1, 2, 3, 4, 5, 6].map(value => numberValue(`mv${value}`));
  const strategy = document.getElementById("strategy").value;
  const spells = curve.reduce((sum, value) => sum + value, 0);
  const weighted = curve.reduce((sum, value, index) => sum + value * [1, 2, 3, 4, 5, 6.5][index], 0);
  const average = spells ? weighted / spells : 0;
  const lands = recommendedLands(curve, strategy);
  const total = lands + spells;
  const creatures = numberValue("creatures");
  const interaction = numberValue("interaction");
  const fixers = Math.min(numberValue("fixers"), lands);
  const pips = Object.fromEntries(["W", "U", "B", "R", "G"].map(color => [color, numberValue(`pips${color}`)]));
  const basics = allocateBasics(lands - fixers, pips);

  document.getElementById("land-count").textContent = lands;
  document.getElementById("spell-count").textContent = spells;
  document.getElementById("average-mv").textContent = average.toFixed(1);
  const status = document.getElementById("deck-status");
  status.textContent = `${total} / 40`;
  status.className = total === 40 ? "status" : `status ${Math.abs(total - 40) <= 2 ? "warning" : "danger"}`;
  renderCurve(curve);

  const sourceChips = Object.entries(basics).map(([color, count]) => {
    const chip = document.createElement("span"); chip.className = "source-chip";
    const amount = document.createElement("b"); amount.textContent = count;
    chip.append(amount, ` ${t.colors[color]}`); return chip;
  });
  if (fixers) {
    const chip = document.createElement("span"); chip.className = "source-chip";
    const amount = document.createElement("b"); amount.textContent = fixers;
    chip.append(amount, ` ${t.fixers}`); sourceChips.push(chip);
  }
  if (!sourceChips.length) { const chip = document.createElement("span"); chip.className = "source-chip"; chip.textContent = t.noColors; sourceChips.push(chip); }
  document.getElementById("source-list").replaceChildren(...sourceChips);

  const checks = [];
  checks.push(recommendation(total === 40 ? t.exact : total < 40 ? t.addCards(40 - total) : t.cutCards(total - 40), total !== 40));
  const creatureRanges = strategy === "aggressive" ? [15, 18] : strategy === "value" ? [13, 16] : [14, 17];
  checks.push(recommendation(creatures < creatureRanges[0] ? t.creaturesLow : creatures > creatureRanges[1] ? t.creaturesHigh : t.creaturesGood, creatures < creatureRanges[0] || creatures > creatureRanges[1]));
  checks.push(recommendation(curve[1] + curve[2] < 8 ? t.earlyLow : t.earlyGood, curve[1] + curve[2] < 8));
  if (curve[4] + curve[5] >= 6) checks.push(recommendation(t.topHeavy, true));
  checks.push(recommendation(interaction < 4 ? t.interactionLow : t.interactionGood, interaction < 4));
  if (Object.values(pips).filter(value => value > 0).length > 2 && fixers < 2) checks.push(recommendation(t.tooManyColors, true));
  document.getElementById("recommendations").replaceChildren(...checks);

  form.dataset.summary = t.copyTemplate({ lands, spells, average: average.toFixed(1), sources: [...Object.entries(basics).map(([color, count]) => `${count} ${t.colors[color]}`), ...(fixers ? [`${fixers} ${t.fixers}`] : [])].join(", ") || t.noColors });
}

function withTracking(url, campaign) {
  if (!url) return "";
  const parsed = new URL(url, window.location.href);
  if (campaign === "support") return parsed.toString();
  parsed.searchParams.set("utm_source", "mtg_facts"); parsed.searchParams.set("utm_medium", "prerelease_planner"); parsed.searchParams.set("utm_campaign", campaign);
  return parsed.toString();
}

function renderSupportLinks() {
  const t = translations[language];
  const definitions = [[config.creatorUrl, t.creatorAction, "creator"], [config.supportUrl, t.supportAction, "support"], [config.affiliateUrl, t.affiliateAction, "affiliate"]].filter(([url]) => Boolean(url));
  document.getElementById("support-actions").replaceChildren(...definitions.map(([url, label, campaign]) => {
    const link = document.createElement("a"); link.className = "support-link"; link.href = withTracking(url, campaign); link.target = "_blank"; link.rel = campaign === "affiliate" ? "sponsored nofollow noopener" : "noopener"; link.dataset.track = `outbound_${campaign}`; link.textContent = label; return link;
  }));
}

function track(name) {
  if (!config.analyticsEndpoint) return;
  const payload = JSON.stringify({ name, language, path: location.pathname, timestamp: new Date().toISOString() });
  navigator.sendBeacon(config.analyticsEndpoint, new Blob([payload], { type: "application/json" }));
}

document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
document.addEventListener("click", event => { const tracked = event.target.closest("[data-track]"); if (tracked) track(tracked.dataset.track); });
form.addEventListener("submit", event => { event.preventDefault(); calculate(); document.getElementById("results").scrollIntoView({ behavior: "smooth", block: "start" }); });
form.addEventListener("reset", () => window.setTimeout(calculate));
form.addEventListener("input", calculate);
document.getElementById("copy-summary").addEventListener("click", async event => {
  const button = event.currentTarget;
  await navigator.clipboard.writeText(form.dataset.summary);
  button.textContent = translations[language].copiedAction;
  window.setTimeout(() => { button.textContent = translations[language].copyAction; }, 1600);
});
setLanguage(language);
