// ── תיק השמאית — לוגיקה בצד הלקוח בלבד ─────────────────────
// הקוד הומר מגרסת ה-React שנבנתה ב-Base44 ל-JavaScript רגיל,
// כדי שהאתר ירוץ כקבצים סטטיים ב-GitHub Pages.

// מספר הפריטים שנכנסים לתיק
const BAG_CAPACITY = 3;

const INITIAL_MESSAGE = "העין סורקת את המדפים. עוד לא הוחלט כלום.";
const FULL_BAG_MESSAGE = "התיק מלא. כדי להכניס משהו חדש, צריך להוציא משהו.";

// ── רשימת החפצים על מדפי הסדקית ──
// השדה isAuthentic נסתר ואינו מוצג על הכרטיס.
// inMessage / outMessage — הערות היומן שמופיעות בשורת החיווי.
const ITEMS = [
  { id: "shears", name: "מספרי חייטים מברזל", description: "כבדים, חלודים מעט, עם חותמת יצרן צרפתית.", isAuthentic: true,
    inMessage: "המספריים נכנסו לתיק. כבדים כמו שהם, שווה לשקול אותם ביד.", outMessage: "החזרת את המספריים למדף. הם כבר רגילים לחזור." },
  { id: "buttons", name: 'קופסת כפתורי "פנינה"', description: "מאה כפתורים נוצצים בקופסת פח מעוטרת.", isAuthentic: false,
    inMessage: "קופסת הכפתורים בתיק. נוצצת מדי בשבילי, אבל בואי נראה.", outMessage: "הקופסה חזרה למדף. כפתור אחד עוד היה יכול להציל את המצב." },
  { id: "thimble", name: "אצבעון כסף חרוט", description: "חריטת פרחים עדינה וראשי תיבות של בעלת בית שנשכחה.", isAuthentic: true,
    inMessage: "האצבעון בתיק. חריטה כזאת לא מגיעה מפלסטיק.", outMessage: "החזרת את האצבעון. אצבע אחת כבר מתגעגעת." },
  { id: "egg", name: 'סיכת "ביצה קיסרית" מוזהבת', description: 'נוצצת, מושלמת מדי, עם "אבני חן" בצבעי ממתקים.', isAuthentic: false,
    inMessage: "הסיכה בתיק. מושלמת מדי, אבל שיהיה.", outMessage: "הסיכה חזרה למדף. גם אבני חן ממתקים צריכות בית." },
  { id: "portrait", name: "דיוקן שמן קטן במסגרת", description: "אישה עם צעיף כחול, וחתימה מטושטשת בפינה.", isAuthentic: true,
    inMessage: "הדיוקן נכנס לתיק. ידיים עדינות, בבקשה.", outMessage: "הדיוקן חזר למדף. הוא יסתדר שם, בין הכפתורים." },
  { id: "lace", name: 'גליל תחרה "בלגית"', description: "דוגמה מושלמת וזהה לאורך כל הגליל.", isAuthentic: false,
    inMessage: "גליל התחרה בתיק. זהירות, שלא ייקרע בדרך.", outMessage: "התחרה חזרה למדף. דפוס כל כך מושלם לא צריך אותי." },
  { id: "machine", name: "מכונת תפירה ידנית מעוטרת", description: "עיטורי זהב מבריקים, בלי סימן שחיקה אחד.", isAuthentic: false,
    inMessage: "המכונה בתיק. עוד תעמוד שם כמו מצבה.", outMessage: "המכונה חזרה למדף. שלוש רגליים ומשקל כבד." },
  { id: "watch", name: "שעון כיס מנחושת", description: "כבר לא מתקתק, אבל המנגנון מבפנים חרוט ביד.", isAuthentic: true,
    inMessage: "השעון בתיק. לא מתקתק, אבל המנגנון יודע לספר.", outMessage: "השעון חזר למדף. גם דממה היא הוכחה." },
  { id: "ring", name: 'טבעת "עתיקה" עם אבן ירוקה', description: "מגיעה בקופסת קטיפה עם תעודת מקוריות מודפסת.", isAuthentic: false,
    inMessage: "הטבעת בתיק. התעודה עוד לא שכנעה אותי.", outMessage: "הטבעת חזרה למדף. קטיפה לא עושה מקורי." },
  { id: "map", name: "מפה ישנה של ירושלים", description: "נייר שביר, דיו דהוי ותיקון בחוט תפירה בפינה.", isAuthentic: false,
    inMessage: "המפה בתיק. עדינה כמו עלה, ואני עוד צריך לקרוא אותה.", outMessage: "המפה חזרה למדף. ירושלים לא בורחת לשום מקום." },
];

// ── איורי קו ב-SVG לכל חפץ (בגוון פליז, דרך currentColor) ──
const LINE = 'fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"';

const DRAWINGS = {
  shears: `<g ${LINE}><path d="M57 57 L99 19 L64 64 Z"/><path d="M63 57 L21 19 L56 64 Z"/><line x1="60" y1="60" x2="27" y2="93"/><line x1="60" y1="60" x2="93" y2="93"/><circle cx="24" cy="96" r="9"/><circle cx="96" cy="96" r="9"/></g><circle cx="60" cy="60" r="2.6" fill="currentColor"/>`,
  buttons: `<g ${LINE}><path d="M24 52 L30 28 L98 28 L92 52 Z"/><rect x="22" y="52" width="72" height="40" rx="2"/><line x1="22" y1="61" x2="94" y2="61"/><path d="M56 40 L60 34 L64 40 L60 46 Z"/><circle cx="40" cy="72" r="5"/><circle cx="58" cy="70" r="5"/><circle cx="76" cy="72" r="5"/><circle cx="103" cy="88" r="5"/></g>`,
  thimble: `<g ${LINE}><path d="M43 46 Q43 24 60 24 Q77 24 77 46 L77 86 L43 86 Z"/><path d="M43 78 L77 78"/><path d="M43 84 L77 84"/><path d="M50 66 Q55 62 60 66 Q65 70 70 66"/></g><g fill="currentColor"><circle cx="50" cy="36" r="1.2"/><circle cx="60" cy="33" r="1.2"/><circle cx="70" cy="36" r="1.2"/><circle cx="47" cy="46" r="1.2"/><circle cx="57" cy="43" r="1.2"/><circle cx="67" cy="43" r="1.2"/><circle cx="74" cy="46" r="1.2"/></g>`,
  egg: `<g ${LINE}><path d="M60 28 C73 28 80 44 80 58 C80 74 71 84 60 84 C49 84 40 74 40 58 C40 44 47 28 60 28 Z"/><path d="M43 52 Q60 46 77 52"/><path d="M41 66 Q60 60 79 66"/><circle cx="60" cy="46" r="3"/><circle cx="60" cy="59" r="3"/><circle cx="52" cy="66" r="2"/><circle cx="68" cy="66" r="2"/><line x1="32" y1="74" x2="88" y2="74"/><circle cx="90" cy="74" r="2"/></g>`,
  portrait: `<g ${LINE}><rect x="26" y="20" width="68" height="80" rx="2"/><rect x="33" y="27" width="54" height="66" rx="1"/><path d="M40 93 Q43 78 60 76 Q77 78 80 93"/><circle cx="60" cy="58" r="12"/><path d="M47 50 Q60 40 73 50"/><path d="M47 50 Q43 62 46 72"/><path d="M73 50 Q77 62 74 72"/><path d="M36 89 q3 -3 6 0"/></g>`,
  lace: `<g ${LINE}><ellipse cx="40" cy="34" rx="14" ry="6"/><path d="M26 34 L26 64"/><path d="M54 34 L54 64"/><path d="M26 64 Q40 71 54 64"/><path d="M54 42 Q76 42 78 60 Q80 78 62 82"/><path d="M62 82 q-3 6 -7 1 q-3 -4 -7 1"/><path d="M60 52 L70 52"/><path d="M62 60 L73 60"/></g>`,
  machine: `<g ${LINE}><rect x="20" y="84" width="80" height="12" rx="2"/><path d="M78 84 L78 40 Q78 32 70 32 L46 32 Q38 32 38 40 L38 66"/><path d="M38 66 L38 74"/><path d="M34 78 L42 78"/><circle cx="88" cy="52" r="10"/><circle cx="88" cy="52" r="3"/><path d="M46 44 L62 44"/><circle cx="68" cy="44" r="1.6"/></g>`,
  watch: `<g ${LINE}><circle cx="60" cy="68" r="26"/><circle cx="60" cy="68" r="20"/><path d="M60 42 L60 32"/><circle cx="60" cy="27" r="5"/><path d="M60 68 L60 54"/><path d="M60 68 L70 74"/><path d="M50 60 q4 -4 8 0"/><path d="M60 48 L60 51 M60 85 L60 88 M40 68 L43 68 M77 68 L80 68"/></g><circle cx="60" cy="68" r="1.6" fill="currentColor"/>`,
  ring: `<g ${LINE}><ellipse cx="50" cy="62" rx="19" ry="17"/><ellipse cx="50" cy="62" rx="11" ry="9.5"/><path d="M43 47 L50 34 L57 47 L50 53 Z"/><path d="M45 44 L55 44"/><rect x="70" y="72" width="32" height="24" rx="1"/><path d="M75 79 L97 79"/><path d="M75 85 L97 85"/><path d="M75 90 L89 90"/></g>`,
  map: `<g ${LINE}><path d="M22 28 L98 24 L98 92 L22 96 Z"/><path d="M47 26 L47 95"/><path d="M71 25 L71 93"/><circle cx="80" cy="44" r="7"/><path d="M80 37 L80 51"/><path d="M73 44 L87 44"/><path d="M30 62 q8 -8 16 0 q8 8 16 0"/><path d="M84 90 L92 82" stroke-dasharray="2 3"/></g>`,
};

// מחזיר את איור ה-SVG של חפץ לפי המזהה שלו
function illustration(id) {
  return `<svg viewBox="0 0 120 120" aria-hidden="true">${DRAWINGS[id] || ""}</svg>`;
}

// ── מצב העמוד (נשמר בזיכרון בלבד ומתאפס בריענון) ──
let bag = [];          // מזהי החפצים שבתיק, לפי סדר ההכנסה
let appraised = false; // האם כבר בוצעה שמאות על התיק הנוכחי
let message = INITIAL_MESSAGE;

// הפניות לאלמנטים בעמוד
const shelfGrid = document.getElementById("shelf-grid");
const bagList = document.getElementById("bag-list");
const bagCount = document.getElementById("bag-count");
const bagMessage = document.getElementById("bag-message");
const appraiseBtn = document.getElementById("appraise-btn");
const resetBtn = document.getElementById("reset-btn");
document.getElementById("bag-capacity").textContent = BAG_CAPACITY;

const findItem = (id) => ITEMS.find((item) => item.id === id);

// ניסוח הסיכום של השמאות
function summaryMessage(authentic, total) {
  if (authentic === 0) return `לא מצאת אף אוצר אמיתי מתוך ${total}.`;
  if (authentic === 1) return `מצאת אוצר אמיתי אחד מתוך ${total}.`;
  return `מצאת ${authentic} אוצרות אמיתיים מתוך ${total}.`;
}

// העברת חפץ מהמדף לתיק, כולל בדיקת מגבלת שלושת הפריטים
function pickItem(id) {
  if (bag.length >= BAG_CAPACITY) {
    message = FULL_BAG_MESSAGE;
    render();
    return;
  }
  bag.push(id);
  appraised = false;
  message = findItem(id).inMessage;
  render();
}

// החזרת חפץ מהתיק אל המדף
function returnItem(id) {
  bag = bag.filter((bagId) => bagId !== id);
  appraised = false;
  message = findItem(id).outMessage;
  render();
}

// רגע האמת: חושף חותמת מקורי/חיקוי על כל פריט בתיק ומסכם
function appraise() {
  if (bag.length === 0) return;
  const authentic = bag.filter((id) => findItem(id).isAuthentic).length;
  appraised = true;
  message = summaryMessage(authentic, bag.length);
  render();
}

// סיבוב חדש: מחזיר את כל הפריטים למדפים ומאפס את התיק
function resetRound() {
  bag = [];
  appraised = false;
  message = INITIAL_MESSAGE;
  render();
}

// ציור המדפים: כל חפץ שאינו בתיק מוצג ככרטיס קלף
function renderShelves() {
  shelfGrid.innerHTML = "";
  ITEMS.filter((item) => !bag.includes(item.id)).forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "item-card card-parchment";
    card.innerHTML = `
      <span class="hole" aria-hidden="true"></span>
      <span class="art">${illustration(item.id)}</span>
      <span class="name">${item.name}</span>
      <span class="desc">${item.description}</span>`;
    card.addEventListener("click", () => pickItem(item.id));
    shelfGrid.appendChild(card);
  });
}

// ציור התיק: החפצים שנאספו, ואחרי שמאות גם החותמות
function renderBag() {
  bagList.innerHTML = "";
  if (bag.length === 0) {
    bagList.innerHTML = '<p class="bag-empty">התיק ריק. עוד לא מצאת שום דבר ששווה משהו.</p>';
    return;
  }
  bag.forEach((id) => {
    const item = findItem(id);
    const row = document.createElement("button");
    row.type = "button";
    row.className = "bag-item card-parchment";
    const stamp = appraised
      ? `<span class="stamp ${item.isAuthentic ? "real" : "fake"}">${item.isAuthentic ? "מקורי" : "חיקוי"}</span>`
      : "";
    row.innerHTML = `
      <span class="art">${illustration(item.id)}</span>
      <span class="text">
        <span class="name">${item.name}</span>
        <span class="hint">לחיצה מחזירה למדף</span>
      </span>
      ${stamp}`;
    row.addEventListener("click", () => returnItem(id));
    bagList.appendChild(row);
  });
}

// עדכון כל המסך לפי המצב הנוכחי: מדפים, תיק, מונה, הודעה וכפתורים
function render() {
  renderShelves();
  renderBag();
  bagCount.textContent = bag.length;
  bagMessage.textContent = message;
  appraiseBtn.disabled = bag.length === 0;
  resetBtn.hidden = !appraised;
}

appraiseBtn.addEventListener("click", appraise);
resetBtn.addEventListener("click", resetRound);

render();
