// Spanish DGT Official Traffic Signs (Anexo I RGCir — Exact Proportions & Pictograms)
// All SVGs enforce preserveAspectRatio="xMidYMid meet" to prevent any stretching or deformation
window.DGT_DATA = window.DGT_DATA || {};

(function () {
  // True equilateral triangle (width 100, height ~88) matching official Spanish P-series danger signs
  const tri = (inner) =>
    `<svg viewBox="0 0 100 92" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
    `<polygon points="50,6 95,84 5,84" fill="#ffffff" stroke="#d52b1e" stroke-width="8.5" stroke-linejoin="round"/>` +
    `${inner}</svg>`;

  const redCircle = (inner) =>
    `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
    `<circle cx="50" cy="50" r="44" fill="#ffffff" stroke="#d52b1e" stroke-width="10"/>` +
    `${inner}</svg>`;

  const blueCircle = (inner) =>
    `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
    `<circle cx="50" cy="50" r="47" fill="#0052a5"/>` +
    `<circle cx="50" cy="50" r="43.5" fill="none" stroke="#ffffff" stroke-width="2.6"/>` +
    `${inner}</svg>`;

  const blueSquare = (inner) =>
    `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
    `<rect x="3" y="3" width="94" height="94" rx="7" fill="#0052a5"/>` +
    `<rect x="7" y="7" width="86" height="86" rx="4.5" fill="none" stroke="#ffffff" stroke-width="2.5"/>` +
    `${inner}</svg>`;

  window.DGT_DATA.SIGNS = [
    // ==================== DANGER WARNING SIGNS (P-series, PDF p.48–56) ====================
    {
      id: "P-1b",
      code: "P-1b",
      category: "danger",
      en: "Junction with priority over road from the left",
      es: "Intersección con prioridad sobre vía a la izquierda",
      zh: "左侧支路优先路口（你有优先权）",
      tip: "官方编号 P-1b：粗黑主杆代表主路（你），左侧垂直细支路代表左侧汇入道路。看到此牌 = 你享有优先权，左侧来车须让行！（对比 P-1a 右垂直、P-1c 右斜向汇入）",
      svg: tri(
        `<polygon points="52,25 57,36 57,75 47,75 47,36" fill="#111827"/>` +
        `<rect x="30" y="54" width="18" height="6.5" fill="#111827"/>`
      )
    },
    {
      id: "P-1c",
      code: "P-1c",
      category: "danger",
      en: "Junction with priority over road joining from the right",
      es: "Intersección con prioridad sobre incorporación por la derecha",
      zh: "右侧斜向汇入优先路口（你有优先权）",
      tip: "官方编号 P-1c（P-1a 为右垂直支路、P-1b 为左垂直支路、P-1d 为左斜向汇入）：粗黑主杆代表主路（你），右侧斜向细分支代表汇入支路。看到此牌 = 你有优先权（priority over right）！",
      svg: tri(
        `<polygon points="48,25 53,36 53,75 43,75 43,36" fill="#111827"/>` +
        `<polygon points="52,55 68,69 64,74 52,63" fill="#111827"/>`
      )
    },
    {
      id: "P-2",
      code: "P-2",
      category: "danger",
      en: "Intersection with right of way to the right",
      es: "Intersección con prioridad de la derecha",
      zh: "无优先权十字路口（右侧来车优先）",
      tip: "黑色大叉 X（两条等宽交叉斜杠）提醒进入无优先权路口，执行通用「右侧来车优先」(right of way to the right)。",
      svg: tri(
        `<path d="M36,48 L64,75 M64,48 L36,75" stroke="#111827" stroke-width="7.5" stroke-linecap="butt"/>`
      )
    },
    {
      id: "P-7",
      code: "P-7",
      category: "danger",
      en: "Level crossing with barriers",
      es: "Paso a nivel con barreras",
      zh: "有栏杆铁路道口",
      tip: "三角形内直接画有栅栏/栏杆图案 = WITH barriers（有栏杆）！对比 P-8 火车头与 P-11 红白大叉 X（无栏杆）。",
      svg: tri(
        `<rect x="27" y="55" width="46" height="4.8" fill="#111827"/>` +
        `<rect x="27" y="66" width="46" height="4.8" fill="#111827"/>` +
        `<rect x="30" y="48" width="4.8" height="28" fill="#111827"/>` +
        `<rect x="41.5" y="48" width="4.8" height="28" fill="#111827"/>` +
        `<rect x="53.5" y="48" width="4.8" height="28" fill="#111827"/>` +
        `<rect x="65" y="48" width="4.8" height="28" fill="#111827"/>`
      )
    },
    {
      id: "P-8",
      code: "P-8",
      category: "danger",
      en: "Level crossing without barriers",
      es: "Paso a nivel sin barreras",
      zh: "无栏杆铁路道口（预告）",
      tip: "三角形内画列车图标 = 无栏杆铁路道口（sin barreras）。2025 新目录（RD 465/2025）已由旧版蒸汽机车更新为现代列车图标，道路过渡期新旧并存。",
      svg: tri(
        `<path d="M26,68 L35,51 C37,48 41,47 46,47 L72,47 L72,68 Z" fill="#111827"/>` +
        `<polygon points="34,53 45,53 45,59 31,59" fill="#ffffff"/>` +
        `<rect x="49" y="53" width="9" height="6" rx="1" fill="#ffffff"/>` +
        `<rect x="61" y="53" width="9" height="6" rx="1" fill="#ffffff"/>` +
        `<rect x="24" y="71" width="52" height="3.2" fill="#111827"/>`
      )
    },
    {
      id: "P-11",
      code: "P-11",
      category: "danger",
      en: "Level crossing without barriers (single rail track)",
      es: "Situación de un paso a nivel sin barreras",
      zh: "无栏杆铁路道口位置（单条铁轨）",
      tip: "设于铁轨紧邻处（区别于提前预告的 P-7/P-8）：官方圣安德烈十字（白底红端头大叉 X）= 无栏杆铁路道口（NO barriers），单条铁轨！",
      svg:
        `<svg viewBox="0 0 100 72" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<g stroke="#111827" stroke-width="1.6" stroke-linejoin="miter">` +
        `<polygon points="10,15 19,6 90,57 81,66" fill="#ffffff"/>` +
        `<polygon points="90,15 81,6 10,57 19,66" fill="#ffffff"/>` +
        `</g>` +
        `<!-- Official Spanish DGT red tips on all 4 arms -->` +
        `<polygon points="10,15 19,6 32,15.5 23,24.5" fill="#d52b1e"/>` +
        `<polygon points="90,15 81,6 68,15.5 77,24.5" fill="#d52b1e"/>` +
        `<polygon points="10,57 19,66 32,56.5 23,47.5" fill="#d52b1e"/>` +
        `<polygon points="90,57 81,66 68,56.5 77,47.5" fill="#d52b1e"/>` +
        `<polygon points="10,15 19,6 90,57 81,66" fill="none" stroke="#111827" stroke-width="1.4"/>` +
        `<polygon points="90,15 81,6 10,57 19,66" fill="none" stroke="#111827" stroke-width="1.4"/>` +
        `</svg>`
    },
    {
      id: "P-11a",
      code: "P-11a",
      category: "danger",
      en: "Level crossing without barriers with MORE than one rail line",
      es: "Situación de un paso a nivel sin barreras de más de una vía férrea",
      zh: "无栏杆铁路道口位置（多条铁轨）",
      tip: "高频二错预警！设于铁轨紧邻处：上方白底红端头大叉 X = 无栏杆；下方多一个同款倒 V（^，双轨下半叉）= 多条铁轨（more than one rail line）！",
      svg:
        `<svg viewBox="0 0 100 104" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<!-- Upper St Andrew Cross -->` +
        `<polygon points="12,15 20,7 88,52 80,60" fill="#ffffff" stroke="#111827" stroke-width="1.4"/>` +
        `<polygon points="88,15 80,7 12,52 20,60" fill="#ffffff" stroke="#111827" stroke-width="1.4"/>` +
        `<polygon points="12,15 20,7 33,15.5 25,23.5" fill="#d52b1e"/>` +
        `<polygon points="88,15 80,7 67,15.5 75,23.5" fill="#d52b1e"/>` +
        `<polygon points="12,52 20,60 33,51.5 25,43.5" fill="#d52b1e"/>` +
        `<polygon points="88,52 80,60 67,51.5 75,43.5" fill="#d52b1e"/>` +
        `<!-- Lower inverted-V chevron indicating >1 rail tracks (shifted cleanly below cross) -->` +
        `<polygon points="12,86 20,94 50,74 80,94 88,86 50,61" fill="#ffffff" stroke="#111827" stroke-width="1.4"/>` +
        `<polygon points="12,86 20,94 33,85.5 25,77.5" fill="#d52b1e"/>` +
        `<polygon points="88,86 80,94 67,85.5 75,77.5" fill="#d52b1e"/>` +
        `</svg>`
    },
    {
      id: "P-16a",
      code: "P-16a",
      category: "danger",
      en: "Steep downhill gradient (10%)",
      es: "Bajada con fuerte pendiente",
      zh: "陡下坡（10%坡度）",
      tip: "从左向右向下滑 = 下坡（downhill）。无标志陡坡（≥7%）窄路会车原则上上坡车优先，但若上坡车可更方便抵达避让港湾（apartadero），则须由上坡车避让下坡车！",
      svg: tri(
        `<polygon points="21,76 79,76 21,50" fill="#111827"/>` +
        `<text x="53" y="55" text-anchor="middle" font-size="14.5" font-weight="900" font-family="Arial,sans-serif" fill="#111827">10%</text>`
      )
    },
    {
      id: "P-16b",
      code: "P-16b",
      category: "danger",
      en: "Steep uphill gradient (10%)",
      es: "Subida con fuerte pendiente",
      zh: "陡上坡（10%坡度）",
      tip: "从左向右向上爬 = 上坡（uphill）。无标志陡坡（≥7%）窄路会车原则上上坡车优先（但若上坡车可更方便抵达避让港湾 apartadero 须避让下坡车）！",
      svg: tri(
        `<polygon points="21,76 79,76 79,50" fill="#111827"/>` +
        `<text x="45" y="55" text-anchor="middle" font-size="14.5" font-weight="900" font-family="Arial,sans-serif" fill="#111827">10%</text>`
      )
    },
    {
      id: "P-19",
      code: "P-19",
      category: "danger",
      en: "Slippery road surface",
      es: "Pavimento deslizante",
      zh: "路面湿滑",
      tip: "车尾下方两条交叉扭曲的轮胎打滑轨迹 = 路面附着力降低、易打滑。",
      svg: tri(
        `<path d="M38,44 L41,36 L59,36 L62,44 L65,45 L65,53 L61,53 L61,56 L56,56 L56,53 L44,53 L44,56 L39,56 L39,53 L35,53 L35,45 Z" fill="#111827"/>` +
        `<rect x="42.5" y="38" width="15" height="5" rx="1" fill="#ffffff"/>` +
        `<path d="M41,57 C34,63 54,67 45,76 M59,57 C47,63 66,68 58,76" fill="none" stroke="#111827" stroke-width="3.6" stroke-linecap="round"/>`
      )
    },
    {
      id: "P-20",
      code: "P-20b (原 P-20)",
      category: "danger",
      en: "Pedestrians (frequent pedestrian area, no zebra crossing)",
      es: "Peatones (P-20b)",
      zh: "注意行人频繁路段",
      tip: "RD 465/2025 新目录将原 P-20 细分为 P-20a（斑马线）、P-20b（行人频繁路段，无斑马线）、P-20c（人行与单车混合过街）。须主动减速观察。",
      svg: tri(
        `<circle cx="51" cy="37" r="4.8" fill="#111827"/>` +
        `<path d="M51,43 L49,59 M50,47 L41,55 M50,47 L59,54 M49,59 L41,75 M49,59 L58,75" stroke="#111827" stroke-width="4.8" stroke-linecap="round"/>`
      )
    },
    {
      id: "P-22",
      code: "P-22",
      category: "danger",
      en: "Cyclists",
      es: "Ciclistas",
      zh: "注意自行车",
      tip: "2026 新规提醒：城外超自行车车速须低于该路段最高限速至少 20 km/h（如 90 路不超过 70 km/h），城内外均须留 ≥1.5m 横向距（多车道须完整变道）！",
      svg: tri(
        `<circle cx="37" cy="68" r="8.2" fill="none" stroke="#111827" stroke-width="3.4"/>` +
        `<circle cx="63" cy="68" r="8.2" fill="none" stroke="#111827" stroke-width="3.4"/>` +
        `<path d="M37,68 L48,55 L59,55 L63,68 M48,55 L51,68 M44,52 L51,52 M59,55 L61,48 L66,48" fill="none" stroke="#111827" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
      )
    },
    {
      id: "P-26",
      code: "P-26",
      category: "danger",
      en: "Falling rocks / landslides",
      es: "Desprendimiento",
      zh: "落石 / 山体滑坡危险",
      tip: "右侧陡峭黑山崖 + 棱角分明的滚落大石块 = 落石滑坡（P-26），区别于 P-33 水平雾线！",
      svg: tri(
        `<polygon points="56,31 78,76 58,76 54,58 59,46" fill="#111827"/>` +
        `<polygon points="48,47 53,49 51,55 45,53" fill="#111827"/>` +
        `<polygon points="42,58 48,60 47,66 40,64" fill="#111827"/>` +
        `<polygon points="49,68 55,69 54,75 48,74" fill="#111827"/>` +
        `<polygon points="34,69 39,70 38,75 32,74" fill="#111827"/>`
      )
    },
    {
      id: "P-33",
      code: "P-33",
      category: "danger",
      en: "Reduced visibility (fog, rain or snow)",
      es: "Visibilidad reducida",
      zh: "能见度降低（雾/雨/雪）",
      tip: "高频错题！2025 新目录（RD 465/2025）已将 P-33 由旧版黑点云更新为「半辆汽车驶入水平平行横线」（避免与低排放区 R-120 混淆，过渡期两版并存）= 能见度降低，绝不是落石！",
      svg: tri(
        `<!-- Half-car emerging on left (RD 465/2025 official P-33) -->` +
        `<path d="M23,62 L27,52 L44,52 L44,71 L38,71 L38,75 L32,75 L32,71 L21,71 L21,63 Z" fill="#111827"/>` +
        `<rect x="29" y="55" width="12" height="5" rx="1" fill="#ffffff"/>` +
        `<!-- Horizontal parallel fog/visibility lines on right -->` +
        `<g stroke="#111827" stroke-width="3.4" stroke-linecap="round">` +
        `<line x1="48" y1="53" x2="73" y2="53"/>` +
        `<line x1="48" y1="60" x2="76" y2="60"/>` +
        `<line x1="48" y1="67" x2="78" y2="67"/>` +
        `<line x1="48" y1="74" x2="74" y2="74"/>` +
        `</g>`
      )
    },

    // ==================== PRIORITY SIGNS (R-1, R-2, R-5, R-6 — PDF p.58–59) ====================
    {
      id: "R-1",
      code: "R-1",
      category: "priority",
      en: "Give way / Yield",
      es: "Ceda el paso",
      zh: "减速让行（倒三角）",
      tip: "倒立等边红边白三角 = 让行，无来车时不必完全停死，但绝不可迫使优先车辆减速或变向。",
      svg:
        `<svg viewBox="0 0 100 92" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<polygon points="5,8 95,8 50,86" fill="#ffffff" stroke="#d52b1e" stroke-width="9" stroke-linejoin="round"/>` +
        `</svg>`
    },
    {
      id: "R-2",
      code: "R-2",
      category: "priority",
      en: "Mandatory STOP",
      es: "Detención obligatoria (STOP)",
      zh: "必须完全停车（八角形 STOP）",
      tip: "正八角形红底白边！无论有无来车必须在停止线完全停稳（0 km/h）；停止线无视线则前移做「二次停车（Doble STOP）」。",
      svg:
        `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="#d52b1e"/>` +
        `<polygon points="32,8 68,8 92,32 92,68 68,92 32,92 8,68 8,32" fill="none" stroke="#ffffff" stroke-width="2.6"/>` +
        `<text x="50" y="60" text-anchor="middle" font-size="25" font-weight="900" font-family="Arial,sans-serif" fill="#ffffff" letter-spacing="1">STOP</text>` +
        `</svg>`
    },
    {
      id: "R-5",
      code: "R-5",
      category: "priority",
      en: "Priority for oncoming traffic (you must give way)",
      es: "Prioridad en sentido contrario",
      zh: "窄路对向来车优先（红圈：你让对方）",
      tip: "【PDF p.59 官方标准】西班牙右行制：右侧向上红箭头 = 你的方向（需让行）；左侧向下黑粗箭头 = 对向来车（享有优先权）。注意：R-5 不是强制 STOP，若对向无来车且不迫使对向车停下，可直接通过！",
      svg: redCircle(
        `<!-- LEFT arrow pointing DOWN (oncoming traffic = BLACK priority) -->` +
        `<polygon points="36,74 24,57 32,57 32,26 40,26 40,57 48,57" fill="#111827"/>` +
        `<!-- RIGHT arrow pointing UP (your lane = RED subordinate) -->` +
        `<polygon points="64,26 52,43 60,43 60,74 68,74 68,43 76,43" fill="#d52b1e"/>`
      )
    },
    {
      id: "R-6",
      code: "R-6",
      category: "priority",
      en: "Priority over oncoming traffic (you have priority)",
      es: "Prioridad respecto al sentido contrario",
      zh: "窄路你有优先权（蓝方 R-6：对方让你）",
      tip: "【PDF p.59 官方标准】官方编号为 R-6（注意 S-6 是隧道结束！）：蓝底方形，右侧向上白粗箭头 = 你的方向（你有优先权）；左侧向下红细箭头 = 对向让行。若对向车辆已先进入窄路，仍须礼让其驶出！",
      svg: blueSquare(
        `<!-- LEFT arrow pointing DOWN (oncoming = RED subordinate) -->` +
        `<polygon points="34,76 23,60 30,60 30,30 38,30 38,60 45,60" fill="#d52b1e" stroke="#ffffff" stroke-width="1"/>` +
        `<!-- RIGHT arrow pointing UP (your lane = WHITE priority) -->` +
        `<polygon points="64,20 51,38 59,38 59,80 69,80 69,38 77,38" fill="#ffffff"/>`
      )
    },

    // ==================== PROHIBITION SIGNS (R-100 to R-308 — PDF p.60–66) ====================
    {
      id: "R-100",
      code: "R-100",
      category: "prohibition",
      en: "Circulation prohibited (all vehicles, both directions)",
      es: "Circulación prohibida",
      zh: "禁止所有车辆双向通行",
      tip: "纯白底红圈无图案（R-100）= 双向禁止一切车辆通行；对比 R-101 红底白杠 = 单向禁止驶入。",
      svg: redCircle(``)
    },
    {
      id: "R-101",
      code: "R-101",
      category: "prohibition",
      en: "No entry",
      es: "Entrada prohibida",
      zh: "禁止驶入（单向禁入）",
      tip: "红底中间一道白色横杠 = 禁止从本侧驶入（对面车可能可以驶出）。",
      svg:
        `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<circle cx="50" cy="50" r="46" fill="#d52b1e"/>` +
        `<rect x="16" y="41.5" width="68" height="17" rx="1.5" fill="#ffffff"/>` +
        `</svg>`
    },
    {
      id: "R-105",
      code: "R-105",
      category: "prohibition",
      en: "Entry prohibited for mopeds",
      es: "Entrada prohibida a ciclomotores",
      zh: "禁止轻便摩托车驶入",
      tip: "红圈 R-105 = 禁止轻便摩托（及残疾人专用机动代步车）进入，勿与禁摩托车 R-104 混淆！对比蓝圈 R-407b = 轻便摩托专用道（含义完全相反！）。",
      svg: redCircle(
        `<circle cx="32" cy="61" r="8.5" fill="none" stroke="#111827" stroke-width="3.8"/>` +
        `<circle cx="67" cy="61" r="8.5" fill="none" stroke="#111827" stroke-width="3.8"/>` +
        `<path d="M32,61 L42,61 L55,50 L67,61 M36,46 L48,46 L56,52 M59,36 L63,46 L67,61 M56,36 L64,36" fill="none" stroke="#111827" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<circle cx="64.5" cy="40.5" r="2.6" fill="#111827"/>`
      )
    },
    {
      id: "R-301",
      code: "R-301",
      category: "prohibition",
      en: "Maximum speed limit (80 km/h)",
      es: "Velocidad máxima (80 km/h)",
      zh: "最高限速 80 km/h（不能超过）",
      tip: "红圈黑字 = 最高限速（Speed limit / 不得超过）；对比蓝圈白字 R-411 = 最低速度！",
      svg: redCircle(
        `<text x="50" y="62.5" text-anchor="middle" font-size="38" font-weight="900" font-family="Arial,sans-serif" fill="#111827">80</text>`
      )
    },
    {
      id: "R-301-fog",
      code: "R-301 + S-890c",
      category: "prohibition",
      en: "Maximum speed 80 km/h in FOG",
      es: "Velocidad máxima 80 km/h con niebla",
      zh: "雾天最高限速 80 km/h",
      tip: "高频错题！下方 S-890c（原 S-890；雪 S-890a、雨 S-890b）补充牌画汽车+水平雾线 = 雾（Fog / Niebla），绝不是洪水！核心考点：仅在雾天条件存在时 80 km/h 生效，天气晴朗按道路常规限速行驶！",
      svg:
        `<svg viewBox="0 0 100 112" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<circle cx="50" cy="35" r="30" fill="#ffffff" stroke="#d52b1e" stroke-width="7.5"/>` +
        `<text x="50" y="44" text-anchor="middle" font-size="25" font-weight="900" font-family="Arial,sans-serif" fill="#111827">80</text>` +
        `<rect x="16" y="72" width="68" height="34" rx="3" fill="#ffffff" stroke="#111827" stroke-width="2.4"/>` +
        `<!-- Half-car + horizontal fog lines (RD 465/2025 S-890c) -->` +
        `<path d="M23,90 L26,82 L41,82 L41,96 L36,96 L36,99 L31,99 L31,96 L22,96 L22,91 Z" fill="#111827"/>` +
        `<rect x="27.5" y="84" width="10" height="4" rx="0.8" fill="#ffffff"/>` +
        `<g stroke="#111827" stroke-width="2.6" stroke-linecap="round">` +
        `<line x1="45" y1="81" x2="77" y2="81"/>` +
        `<line x1="45" y1="87" x2="77" y2="87"/>` +
        `<line x1="45" y1="93" x2="77" y2="93"/>` +
        `<line x1="45" y1="99" x2="75" y2="99"/>` +
        `</g>` +
        `</svg>`
    },
    {
      id: "R-305",
      code: "R-305",
      category: "prohibition",
      en: "Overtaking prohibited",
      es: "Adelantamiento prohibido",
      zh: "禁止超车（同时禁止掉头 U-turn！）",
      tip: "左红右黑：禁止超越机动车（但在不侵占对向车道的前提下允许超越两轮摩托车及自行车等非机动车）；无特别允许标志时亦禁掉头。挂在危险牌下不随危险结束自动解除（同杆自动解除仅限 R-301/S-7/S-9），须遇 R-502/R-500 解除！",
      svg: redCircle(
        `<!-- Left car (RED) -->` +
        `<path d="M23,49 L26,41 L42,41 L45,49 L47,50 L47,59 L43,59 L43,63 L39,63 L39,59 L29,59 L29,63 L25,63 L25,59 L21,59 L21,50 Z" fill="#d52b1e"/>` +
        `<rect x="27.5" y="43" width="13" height="5" rx="1" fill="#ffffff"/>` +
        `<!-- Right car (BLACK) -->` +
        `<path d="M55,49 L58,41 L74,41 L77,49 L79,50 L79,59 L75,59 L75,63 L71,63 L71,59 L61,59 L61,63 L57,63 L57,59 L53,59 L53,50 Z" fill="#111827"/>` +
        `<rect x="59.5" y="43" width="13" height="5" rx="1" fill="#ffffff"/>`
      )
    },
    {
      id: "R-307",
      code: "R-307",
      category: "prohibition",
      en: "Stopping and parking prohibited",
      es: "Parada y estacionamiento prohibido",
      zh: "禁止临停和长停（红叉 X = 两个都禁）",
      tip: "蓝底红圈 + 两道红色交叉斜杠（X）= 临停和长停全部禁止！仅限标志所在一侧，无补充牌时从标志起至下一路口自动终止。对比单斜杠 R-308。",
      svg:
        `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<defs><clipPath id="clipR307"><circle cx="50" cy="50" r="40"/></clipPath></defs>` +
        `<circle cx="50" cy="50" r="44" fill="#0052a5" stroke="#d52b1e" stroke-width="10"/>` +
        `<g clip-path="url(#clipR307)"><path d="M16,16 L84,84 M84,16 L16,84" stroke="#d52b1e" stroke-width="10"/></g>` +
        `</svg>`
    },
    {
      id: "R-308",
      code: "R-308",
      category: "prohibition",
      en: "Parking prohibited (stopping allowed)",
      es: "Estacionamiento prohibido",
      zh: "禁止长停（单红斜线 = 允许 <2 分钟临停）",
      tip: "蓝底红圈 + 单道红色斜杠（\\）= 只禁止长停（Estacionar），允许 <2 分钟且司机不离车的临停（Parar）！仅限标志所在一侧，无补充牌时至下一路口自动终止。",
      svg:
        `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<defs><clipPath id="clipR308"><circle cx="50" cy="50" r="40"/></clipPath></defs>` +
        `<circle cx="50" cy="50" r="44" fill="#0052a5" stroke="#d52b1e" stroke-width="10"/>` +
        `<g clip-path="url(#clipR308)"><path d="M16,16 L84,84" stroke="#d52b1e" stroke-width="10"/></g>` +
        `</svg>`
    },

    // ==================== OBLIGATION SIGNS (Blue Circle R-4xx — PDF p.69) ====================
    {
      id: "R-407a",
      code: "R-407a",
      category: "obligation",
      en: "Reserved cycle track (bicycles only)",
      es: "Vía reservada para ciclos o vía ciclista",
      zh: "自行车专用道（蓝圈 = 强制/专用）",
      tip: "蓝底实心圆 + 白色自行车 = 强制自行车必须走此道，且禁止其他所有道路使用者（含行人及其他车辆）进入！",
      svg: blueCircle(
        `<circle cx="32" cy="60" r="11" fill="none" stroke="#ffffff" stroke-width="3.8"/>` +
        `<circle cx="68" cy="60" r="11" fill="none" stroke="#ffffff" stroke-width="3.8"/>` +
        `<path d="M32,60 L46,43 L60,43 L68,60 M46,43 L50,60 M41,39 L50,39 M60,43 L62,34 L69,34" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`
      )
    },
    {
      id: "R-407b",
      code: "R-407b",
      category: "obligation",
      en: "Reserved moped track (mopeds only)",
      es: "Vía reservada a ciclomotores",
      zh: "轻便摩托车专用道（其他车一律禁止）",
      tip: "高频错题（错2次）！蓝圈 = 强制与专用，绝不是禁止！强制轻便摩托走此道，且禁止其他所有道路使用者（含行人、自行车及其他车辆）进入。",
      svg: blueCircle(
        `<circle cx="31" cy="62" r="9" fill="none" stroke="#ffffff" stroke-width="3.8"/>` +
        `<circle cx="68" cy="62" r="9" fill="none" stroke="#ffffff" stroke-width="3.8"/>` +
        `<path d="M31,62 L42,62 L55,50 L68,62 M35,46 L48,46 L56,52 M59,35 L64,46 L68,62 M56,35 L65,35" fill="none" stroke="#ffffff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<circle cx="65.5" cy="40" r="2.8" fill="#ffffff"/>`
      )
    },
    {
      id: "R-411",
      code: "R-411",
      category: "obligation",
      en: "Minimum mandatory speed (70 km/h)",
      es: "Velocidad mínima (70 km/h)",
      zh: "最低强制速度 70 km/h（不能低于）",
      tip: "高频错题！蓝圈白字 = 最低强制速度（不得低于）；红圈黑字 R-301 = 最高限速（不得超过）！",
      svg: blueCircle(
        `<text x="50" y="63" text-anchor="middle" font-size="38" font-weight="900" font-family="Arial,sans-serif" fill="#ffffff">70</text>`
      )
    },

    // ==================== INDICATION SIGNS (S-series — PDF p.75–77) ====================
    {
      id: "S-19",
      code: "S-19",
      category: "indication",
      en: "Bus stop",
      es: "Parada de autobuses",
      zh: "公交车站（非公交专用道！）",
      tip: "【PDF p.75 官方标准】蓝方内嵌「白色内框 + 黑色公交车」= 公交车站（Parada de autobuses），切勿与 S-51a 多车道公交专用道混淆！",
      svg: blueSquare(
        `<rect x="19" y="19" width="62" height="62" rx="3" fill="#ffffff"/>` +
        `<!-- Official black side-profile bus inside white square -->` +
        `<rect x="26" y="34" width="48" height="26" rx="4" fill="#111827"/>` +
        `<rect x="30" y="38" width="9" height="9" rx="1" fill="#ffffff"/>` +
        `<rect x="42" y="38" width="11" height="9" rx="1" fill="#ffffff"/>` +
        `<rect x="56" y="38" width="14" height="9" rx="1" fill="#ffffff"/>` +
        `<circle cx="37" cy="61" r="5" fill="#111827" stroke="#ffffff" stroke-width="2"/>` +
        `<circle cx="62" cy="61" r="5" fill="#111827" stroke="#ffffff" stroke-width="2"/>`
      )
    },
    {
      id: "S-51",
      code: "S-51a (原 S-51)",
      category: "indication",
      en: "Reserved lane for buses / authorized vehicles",
      es: "Carril reservado para autobuses (S-51a)",
      zh: "公交专用车道（S-51a / BUS）",
      tip: "RD 465/2025 新目录拆分为 S-51a（公交等专用道，内含授权车型图标）与 S-51b（VAO 车道）。虚线分隔处其他车辆可为转弯等（非停放/超车/掉头）借道但须让行公交；算城区 30/50 限速车道数时不计入公交道！",
      svg: blueSquare(
        `<line x1="46" y1="16" x2="46" y2="84" stroke="#ffffff" stroke-width="2.4" stroke-dasharray="6 5"/>` +
        `<!-- Left general lane arrow -->` +
        `<polygon points="27,20 18,33 24,33 24,80 30,80 30,33 36,33" fill="#ffffff"/>` +
        `<!-- Right BUS lane arrow + bus icon + BUS text -->` +
        `<polygon points="71,18 63,29 68,29 68,42 74,42 74,29 79,29" fill="#ffffff"/>` +
        `<rect x="55" y="46" width="32" height="17" rx="3" fill="#ffffff"/>` +
        `<rect x="58" y="49" width="7" height="5" rx="0.8" fill="#0052a5"/>` +
        `<rect x="67" y="49" width="8" height="5" rx="0.8" fill="#0052a5"/>` +
        `<rect x="77" y="49" width="7" height="5" rx="0.8" fill="#0052a5"/>` +
        `<circle cx="62" cy="64" r="3.2" fill="#ffffff" stroke="#0052a5" stroke-width="1.4"/>` +
        `<circle cx="80" cy="64" r="3.2" fill="#ffffff" stroke="#0052a5" stroke-width="1.4"/>` +
        `<text x="71" y="81" text-anchor="middle" font-size="13" font-weight="900" font-family="Arial,sans-serif" fill="#ffffff">BUS</text>`
      )
    },
    {
      id: "S-50",
      code: "S-50e (S-50 系列)",
      category: "indication",
      en: "Minimum speed 70 km/h in middle and left lanes",
      es: "Velocidad mínima de 70 km/h en carril central e izquierdo",
      zh: "车道指示：中/左车道最低速度 70 km/h",
      tip: "单向三车道（无拓宽）中/左车道嵌入「蓝圈白环 70」= 最低速度 70，达不到 70 只能走最右道。高频陷阱：即使车速 ≥70 km/h，只要右侧空闲仍须靠最右车道行驶！",
      svg: blueSquare(
        `<line x1="38" y1="16" x2="38" y2="84" stroke="#ffffff" stroke-width="2" stroke-dasharray="5 5"/>` +
        `<line x1="63" y1="16" x2="63" y2="84" stroke="#ffffff" stroke-width="2" stroke-dasharray="5 5"/>` +
        `<polygon points="24,18 18,28 22,28 22,82 26,82 26,28 30,28" fill="#ffffff"/>` +
        `<polygon points="50.5,18 44.5,28 48.5,28 48.5,82 52.5,82 52.5,28 56.5,28" fill="#ffffff"/>` +
        `<polygon points="77,18 71,28 75,28 75,82 79,82 79,28 83,28" fill="#ffffff"/>` +
        `<circle cx="24" cy="54" r="10.5" fill="#0052a5" stroke="#ffffff" stroke-width="2.2"/>` +
        `<text x="24" y="58" text-anchor="middle" font-size="11" font-weight="900" font-family="Arial,sans-serif" fill="#ffffff">70</text>` +
        `<circle cx="50.5" cy="54" r="10.5" fill="#0052a5" stroke="#ffffff" stroke-width="2.2"/>` +
        `<text x="50.5" y="58" text-anchor="middle" font-size="11" font-weight="900" font-family="Arial,sans-serif" fill="#ffffff">70</text>`
      )
    },
    {
      id: "S-28",
      code: "S-28",
      category: "indication",
      en: "Play & living street (max 10 km/h, pedestrians have priority)",
      es: "Zona de estancia y juego (antes Calle residencial)",
      zh: "休闲与游戏区（最高限速 10 km/h，行人优先）",
      tip: "【RD 465/2025 新规】原「住宅街 Calle residencial」已更名为 Zona de estancia y juego，最高限速由 20 下调至 10 km/h！允许游戏运动、自行车/VMP 原则上可双向通行、仅划定车位可停；原 20 km/h 规则现归属新标志 S-47（共存区，禁游戏运动）。",
      svg: blueSquare(
        `<!-- House top-right -->` +
        `<polygon points="54,32 69,20 84,32 84,48 54,48" fill="#ffffff"/>` +
        `<rect x="65" y="38" width="7" height="10" fill="#0052a5"/>` +
        `<!-- Car bottom-right -->` +
        `<path d="M55,68 L58,61 L75,61 L78,68 L81,69 L81,76 L77,76 L77,79 L73,79 L73,76 L61,76 L61,79 L57,79 L57,76 L53,76 L53,69 Z" fill="#ffffff"/>` +
        `<!-- Adult & child playing ball left -->` +
        `<circle cx="26" cy="40" r="4.2" fill="#ffffff"/>` +
        `<path d="M26,45 L26,64 M26,50 L18,57 M26,50 L34,57 M26,64 L20,79 M26,64 L31,79" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>` +
        `<circle cx="42" cy="56" r="3.4" fill="#ffffff"/>` +
        `<path d="M42,60 L42,71 M42,63 L36,68 M42,63 L48,66 M42,71 L38,79 M42,71 L46,79" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>` +
        `<circle cx="37" cy="45" r="2.6" fill="#ffffff"/>`
      )
    },

    // ==================== ROADWORKS, MARKINGS & V-SIGNALS ====================
    {
      id: "TR-301",
      code: "TR-301",
      category: "roadworks",
      en: "Temporary maximum speed 60 km/h during roadworks (all vehicles)",
      es: "Velocidad máxima temporal 60 km/h por obras",
      zh: "施工路段临时最高限速 60 km/h（适用所有车辆）",
      tip: "黄底表示临时施工信号（优先级第 2 级，高于红绿灯和白底路牌！），约束所有经过施工区间的车辆，不是只限施工车！",
      svg:
        `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<circle cx="50" cy="50" r="44" fill="#ffcc00" stroke="#d52b1e" stroke-width="10"/>` +
        `<text x="50" y="62.5" text-anchor="middle" font-size="38" font-weight="900" font-family="Arial,sans-serif" fill="#111827">60</text>` +
        `</svg>`
    },
    {
      id: "TS-2-lanes",
      code: "TS-62",
      category: "roadworks",
      en: "Two lanes diverted onto opposite carriageway due to roadworks",
      es: "Desvío de dos carriles por la calzada opuesta",
      zh: "施工：两条车道分流至对向车行道",
      tip: "高频错题！官方施工规范 8.3-IC 编码为 TS-62（TS-60 单道转对向、TS-61 一转一留）。两条并排曲线向左越过中线 = 两条车道被分流到对向车行道。",
      svg:
        `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<rect x="5" y="5" width="90" height="90" rx="7" fill="#ffcc00" stroke="#111827" stroke-width="3.5"/>` +
        `<line x1="50" y1="14" x2="50" y2="86" stroke="#111827" stroke-width="2.6" stroke-dasharray="6 5"/>` +
        `<path d="M64,84 C64,58 29,52 29,21 M29,21 L22,30 M29,21 L36,30" fill="none" stroke="#111827" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<path d="M78,84 C78,56 43,50 43,21 M43,21 L36,30 M43,21 L50,30" fill="none" stroke="#111827" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>` +
        `</svg>`
    },
    {
      id: "M-yellow-broken",
      code: "Marca amarilla discontinua",
      category: "markings",
      en: "Yellow broken kerb line: parking prohibited (stopping allowed)",
      es: "Línea amarilla discontinua: prohibido estacionar",
      zh: "黄色虚线：禁止长停（允许临停）",
      tip: "黄虚线只禁长停（允许 <2 分钟且人不离车临停）；黄实线禁止临停和长停；黄色锯齿标线（Marca en zigzag）本身仅禁泊车（常用于装卸区或公交站），但若位于公交车站，依 Art. 94 通用规则同时禁临停与泊车！",
      svg:
        `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<rect x="4" y="4" width="92" height="92" rx="9" fill="#334155"/>` +
        `<rect x="4" y="70" width="92" height="26" rx="4" fill="#94a3b8"/>` +
        `<line x1="10" y1="68" x2="90" y2="68" stroke="#ffcc00" stroke-width="7.5" stroke-dasharray="14 9"/>` +
        `<text x="50" y="39" text-anchor="middle" font-size="12.5" font-weight="800" font-family="Arial,sans-serif" fill="#ffffff">NO PARKING</text>` +
        `<text x="50" y="54" text-anchor="middle" font-size="11" font-family="Arial,sans-serif" fill="#fde047">Stopping OK</text>` +
        `</svg>`
    },
    {
      id: "V-16",
      code: "V-16",
      category: "vsignals",
      en: "Connected V-16 emergency beacon (mandatory since Jan 1, 2026)",
      es: "Baliza luminosa V-16 conectada (obligatoria desde 2026)",
      zh: "V-16 联网警示灯（2026.1.1 起强制取代三角牌）",
      tip: "2026 强制装备！无需下车，从车窗伸手吸附在车顶最高处（无法吸附车顶时可吸附于驾驶员侧车门最高处），360° 闪烁黄光可见 1 公里并自动向 DGT 3.0 发送精准定位。",
      svg:
        `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<rect x="4" y="4" width="92" height="92" rx="12" fill="#0f172a"/>` +
        `<circle cx="50" cy="52" r="26" fill="rgba(255,204,0,0.22)"/>` +
        `<path d="M35,64 L65,64 L60,44 C59,39 41,39 40,44 Z" fill="#ffcc00" stroke="#ffffff" stroke-width="1.8"/>` +
        `<rect x="32" y="64" width="36" height="9" rx="3" fill="#475569"/>` +
        `<path d="M50,18 L50,29 M25,33 L33,39 M75,33 L67,39 M19,52 L29,52 M81,52 L71,52" stroke="#fde047" stroke-width="3.8" stroke-linecap="round"/>` +
        `<text x="50" y="88" text-anchor="middle" font-size="11" font-weight="800" font-family="Arial,sans-serif" fill="#fde047">V-16 DGT 3.0</text>` +
        `</svg>`
    },
    {
      id: "V-13",
      code: "V-13",
      category: "vsignals",
      en: "Novice driver L-plate (first licence < 1 year, rear left)",
      es: "Señal V-13 conductor novel (15×19,5 cm, 1 año)",
      zh: "新手 L 牌（首本驾照第 1 年，贴车后左侧可见处）",
      tip: "官方尺寸 15 × 19.5 cm 全幅绿色反光底（外缘细金属卷边）+ 白色哑光 L，贴于车后左侧可见处。曾持任意驾照（permiso，如 AM）满 1 年再考新照方免贴（未满 1 年须补足 1 年）；酒精新手期为 2 年！",
      svg:
        `<svg viewBox="0 0 77 100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">` +
        `<rect x="2" y="2" width="73" height="96" rx="3.5" fill="#008a3e" stroke="#111827" stroke-width="1.6"/>` +
        `<path d="M22,18 L22,80 L58,80" fill="none" stroke="#ffffff" stroke-width="14.5" stroke-linecap="square" stroke-linejoin="miter"/>` +
        `</svg>`
    }
  ];

  // 10 High-Frequency Confusable Sign Pairs (易混标志并排 PK — Official RGCir Codes)
  window.DGT_DATA.SIGN_PK_PAIRS = [
    {
      id: "pk-1",
      title: "公交站 (S-19) vs 公交专用道 (S-51a)",
      leftId: "S-19",
      rightId: "S-51",
      diff: "S-19 是蓝方内嵌「白框黑公交车」= 公交车站（Bus stop）；S-51a（原 S-51）是蓝底多车道虚线箭头 + 公交车图标/BUS = 公交专用道（Bus lane）。PDF p.75 专门警告极易混淆！"
    },
    {
      id: "pk-2",
      title: "红色最高限速 (R-301) vs 蓝色最低速度 (R-411)",
      leftId: "R-301",
      rightId: "R-411",
      diff: "红圈黑字 R-301 = 最高限速（不得超过）；蓝圈白字 R-411 = 最低强制速度（不得低于）。颜色铁律：红禁蓝专/蓝强！"
    },
    {
      id: "pk-3",
      title: "轻便摩托禁入 (R-105) vs 轻便摩托专用 (R-407b)",
      leftId: "R-105",
      rightId: "R-407b",
      diff: "完全相反的意思！红圈 R-105 = 禁止轻便摩托（及残疾人机动代步车）进入，勿与禁摩托 R-104 混淆；蓝圈 R-407b = 强制轻便摩托走此道，且禁止其他所有道路使用者（含行人及其他车辆）进入。"
    },
    {
      id: "pk-4",
      title: "有栏杆铁路道口 (P-7) vs 无栏杆多轨铁道口 (P-11a)",
      leftId: "P-7",
      rightId: "P-11a",
      diff: "P-7 三角形里画栅栏 = 提前预告 WITH barriers（有栏杆）；白底红端头圣安德烈大叉 X（P-11/P-11a）设于铁轨紧邻处 = NO barriers（无栏杆），下方多一个倒 V（^）= 多条铁轨！"
    },
    {
      id: "pk-5",
      title: "能见度低 (P-33) vs 落石滑坡 (P-26)",
      leftId: "P-33",
      rightId: "P-26",
      diff: "P-33（2025 新目录已由旧版黑点云改为「半车+水平平行横线」，过渡期两版并存）= 雾/雨/雪能见度低；P-26 是右侧黑色山崖滚落「大块棱角石块」= 落石/山体滑坡。"
    },
    {
      id: "pk-6",
      title: "右侧汇入你优先 (P-1c) vs 十字路口右车优先 (P-2)",
      leftId: "P-1c",
      rightId: "P-2",
      diff: "P-1c 粗黑主杆+右侧斜向细支路 = Priority OVER right（你有优先权）；P-2 黑色交叉 X = Right of way TO the right（右方来车优先，你让右边）。"
    },
    {
      id: "pk-7",
      title: "窄路你让对向 (R-5) vs 窄路对向让你 (R-6)",
      leftId: "R-5",
      rightId: "R-6",
      diff: "西班牙右行制：右侧向上箭头代表你的方向！红圈 R-5 我方（右）红箭 = 对向优先你让行；蓝方 R-6 我方（右）白箭 = 你有优先权！（注：S-6 是隧道结束！）"
    },
    {
      id: "pk-8",
      title: "禁临停+禁长停 (R-307) vs 只禁长停 (R-308)",
      leftId: "R-307",
      rightId: "R-308",
      diff: "蓝底红圈两道交叉红杠 X（R-307）= 临停和长停全禁；单道红斜杠（R-308）= 只禁长停，允许 <2 分钟且人不离车的临停。"
    },
    {
      id: "pk-9",
      title: "陡下坡 (P-16a) vs 陡上坡 (P-16b)",
      leftId: "P-16a",
      rightId: "P-16b",
      diff: "从左向右看斜面方向：往下滑是下坡（Downhill），往上爬是上坡（Uphill）。无标志陡坡（≥7%）窄路会车原则上上坡车优先，但若上坡车可更方便抵达避让港湾（apartadero）须避让下坡车！"
    },
    {
      id: "pk-10",
      title: "双向全禁 (R-100) vs 单向禁止驶入 (R-101)",
      leftId: "R-100",
      rightId: "R-101",
      diff: "纯白底红圈 R-100 = 双向所有车辆禁止通行；红底白横杠 R-101 = 单向禁止驶入（对面车可能可以驶出）。"
    }
  ];
})();
