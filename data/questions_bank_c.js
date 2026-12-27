// DGT Permiso B Official-Style Trilingual Question Bank — Part C (Deep Chapter Expansion across Chapters 1–17)
window.DGT_DATA = window.DGT_DATA || {};
window.DGT_DATA.QUESTIONS = window.DGT_DATA.QUESTIONS || [];

(function () {
  const BANK_C = [
    // === CH 1 & 2 Deep Drills ===
    {
      id: "EX-001", chapter: 1, source: "official", errorCategory: "rule",
      q: { en: "Which vehicles are prohibited from entering a motorway (autopista) or dual carriageway (autovía)?", es: "¿Qué vehículos tienen prohibida la entrada en autopistas y autovías?", zh: "以下哪类车辆被禁止驶入高速公路（autopista 和 autovía）？" },
      options: [
        { en: "Pedestrians, animals, animal-drawn vehicles, mopeds, and vehicles for people with reduced mobility.", es: "Peatones, animales, vehículos de tracción animal, ciclomotores y vehículos para personas de movilidad reducida.", zh: "行人、动物、畜力车、轻便摩托车（≤50cc）及残障代步车。" },
        { en: "Motorcycles under 150 cc.", es: "Motocicletas de menos de 150 cc.", zh: "150cc 以下摩托车（125cc 可以上高速！）。" },
        { en: "Passenger cars towing a light trailer.", es: "Turismos con remolque ligero.", zh: "带轻型拖车的私家车。" }
      ],
      answer: 0,
      explanation: "高速仅允许能达到 60 km/h 以上的机动车上路；轻便摩托（最高 45）、行人、畜力车、VMP 均禁止上高速！",
      keyRule: "高速禁入名单：行人、畜力车、轻便摩托、VMP、低于60km/h的慢车。"
    },
    {
      id: "EX-002", chapter: 1, source: "official", errorCategory: "number",
      q: { en: "What is the minimum age to obtain a Class B driving licence in Spain?", es: "¿Cuál es la edad mínima para obtener el permiso de la clase B en España?", zh: "在西班牙考取 B 类小车驾照的最低法定年龄是多少岁？" },
      options: [
        { en: "16 years old.", es: "16 años.", zh: "16 岁。" },
        { en: "18 years old.", es: "18 años.", zh: "18 岁（考理论可提前 3 个月满 17 岁 9 个月报名）。" },
        { en: "21 years old.", es: "21 años.", zh: "21 岁。" }
      ],
      answer: 1,
      explanation: "AM（轻便摩托）= 15 岁；A1（125cc摩托）= 16 岁；B（小车）& A2 = 18 岁。",
      keyRule: "驾照年龄：AM 15岁 ｜ A1 16岁 ｜ B & A2 18岁。"
    },
    {
      id: "EX-003", chapter: 2, source: "official", errorCategory: "number",
      q: { en: "If you lose ALL your points on your driving licence, how long must you wait (as a general driver) before taking the recovery course and exam?", es: "Si pierde la totalidad de los puntos de su permiso, ¿cuánto tiempo debe esperar como conductor general para volver a obtenerlo?", zh: "如果普通驾驶员的驾照积分全部扣光（0 分），通常需要被吊销等待多久才能重考恢复？" },
      options: [
        { en: "6 months (3 months for professional drivers).", es: "6 meses (3 meses para conductores profesionales).", zh: "6 个月（职业司机 3 个月），恢复后初始为 8 分！" },
        { en: "1 month.", es: "1 mes.", zh: "1 个月。" },
        { en: "3 years.", es: "3 años.", zh: "3 年。" }
      ],
      answer: 0,
      explanation: "扣光积分首次吊销等待 6 个月（职业司机 3 个月）；若 3 年内再次扣光，等待期翻倍至 12 个月（职业 6 个月）！重新拿回驾照后从 8 分重新开始。",
      keyRule: "积分清零首次等 6 个月（职业 3 个月），重获后回到 8 分！"
    },
    {
      id: "EX-004", chapter: 2, source: "official", errorCategory: "number",
      q: { en: "What is the maximum number of points a driver can accumulate on a Spanish driving licence?", es: "¿Cuál es el saldo máximo de puntos que puede alcanzar un conductor en España?", zh: "西班牙驾照积分的最高封顶上限是多少分？" },
      options: [
        { en: "12 points.", es: "12 puntos.", zh: "12 分。" },
        { en: "15 points.", es: "15 puntos.", zh: "15 分。" },
        { en: "20 points.", es: "20 puntos.", zh: "20 分。" }
      ],
      answer: 1,
      explanation: "8 分（新手）→ 2年无扣分变 12 分 → 再 3 年变 14 分 → 再 3 年达上限 15 分！",
      keyRule: "西班牙驾照最高封顶 = 15 分！"
    },
    {
      id: "EX-005", chapter: 2, source: "official", errorCategory: "number",
      q: { en: "When a private car reaches 10 years of age, how often must it pass the ITV technical inspection?", es: "Cuando un turismo particular cumple 10 años de antigüedad, ¿con qué frecuencia debe pasar la ITV?", zh: "私家车车龄满 10 年以后，需要多久进行一次 ITV 年检？" },
      options: [
        { en: "Every 6 months.", es: "Cada 6 meses.", zh: "每半年一次（那是 10 年以上货车标准！）。" },
        { en: "Every year (annually).", es: "Todos los años (anualmente).", zh: "每年一次。" },
        { en: "Every 2 years.", es: "Cada 2 años.", zh: "每 2 年一次。" }
      ],
      answer: 1,
      explanation: "私家车 ITV：0–4 年免检，4–10 年每 2 年，>10 年每年一检！（对比轻货车 ≤3500kg：0–2 免检，2–6 每2年，6–10 每年，>10 每半年！）",
      keyRule: "私家车满 10 年 = 每年 1 次；轻货车满 10 年 = 每半年 1 次！"
    },
    {
      id: "EX-006", chapter: 2, source: "official", errorCategory: "rule",
      q: { en: "If you change your home address (domicilio), within how many days must you notify the DGT Traffic Authority?", es: "Si cambia de domicilio, ¿en qué plazo debe comunicarlo a la Jefatura de Tráfico?", zh: "如果你搬家更换了住址，必须在多少天内通知 DGT 交通局更新地址？" },
      options: [
        { en: "Within 15 days.", es: "En un plazo de 15 días.", zh: "15 天内（且完全免费）。" },
        { en: "Within 90 days.", es: "En un plazo de 90 días.", zh: "90 天内。" },
        { en: "Only when your licence expires.", es: "Solo al renovar el permiso.", zh: "等驾照到期换证时再改。" }
      ],
      answer: 0,
      explanation: "重要行政期限对比：换住址通知 DGT = 15 天；卖家报备卖车 = 10 天；买家办理过户登记证 = 30 天；事故保险报案 = 7 天！",
      keyRule: "期限记忆：保险报案 7 天 ｜ 卖车报备 10 天 ｜ 改住址 15 天 ｜ 买车过户 30 天！"
    },
    {
      id: "EX-007", chapter: 2, source: "official", errorCategory: "rule",
      q: { en: "Which vehicles are allowed to be driven with a Class B licence regarding three-wheeled motorcycles (tricycles)?", es: "Con el permiso B, ¿puede conducir triciclos de motor de más de 15 kW?", zh: "持 B 照驾驶功率超过 15 kW 的机动三轮车（tricycle），需要满足什么年龄条件？" },
      options: [
        { en: "Yes, once the holder is at least 21 years old.", es: "Sí, siempre que el titular tenga al menos 21 años cumplidos.", zh: "可以，但持证人必须年满 21 周岁！" },
        { en: "Yes, from age 18 immediately.", es: "Sí, desde los 18 años.", zh: "满 18 岁即可。" },
        { en: "Never with a Class B licence.", es: "Nunca con el permiso B.", zh: "B 照绝不能开。" }
      ],
      answer: 0,
      explanation: "B 照冷门常考题：≤15 kW 三轮摩托满 18 岁可开；>15 kW 机动三轮车须持 B 照且年满 21 岁！",
      keyRule: "B 照开 >15 kW 三轮车 = 须年满 21 岁！"
    },
    {
      id: "EX-008", chapter: 2, source: "official", errorCategory: "rule",
      q: { en: "Must a car that is parked permanently on a public street (not being driven) still have active compulsory civil liability insurance?", es: "Un turismo estacionado permanentemente en la vía pública sin circular, ¿debe tener el seguro obligatorio en vigor?", zh: "一辆长期停在公共街道上不开的汽车，也必须保持有效的强制险吗？" },
      options: [
        { en: "Yes, every motor vehicle parked or kept in Spain (unless officially deregistered 'de baja') must be insured.", es: "Sí, todo vehículo matriculado que no esté dado de baja debe tener seguro obligatorio aunque esté estacionado.", zh: "是的！只要未办理正式注销（baja），停在路边甚至车库也必须有有效强制险！" },
        { en: "No, insurance is only required while the engine is running.", es: "No, solo cuando circula.", zh: "不需要，开上路才需要。" },
        { en: "Only if parked in a paid blue zone.", es: "Solo en zona azul.", zh: "仅停在蓝色收费区才需要。" }
      ],
      answer: 0,
      explanation: "西班牙法律规定：所有未办理注销登记的机动车，哪怕停在车库或路边不开，也必须持续投保强制险（因为停着的车也可能自燃或溜车伤人）！",
      keyRule: "未注销（baja）的车，停着不开也必须有强制险！"
    },

    // === CH 3 Signaling Deep Drills ===
    {
      id: "EX-009", chapter: 3, source: "official", errorCategory: "rule",
      q: { en: "What does a police officer blowing short, frequent blasts on a whistle mean?", es: "¿Qué ordena un agente con toques cortos y frecuentes de silbato?", zh: "交警吹响「短促而连续（short and frequent）」的哨声代表什么命令？" },
      options: [
        { en: "Order to STOP vehicles.", es: "Ordena la DETENCIÓN de los vehículos.", zh: "命令车辆立即停车！" },
        { en: "Order to resume moving.", es: "Ordena reanudar la marcha.", zh: "命令恢复行驶（长哨声才是恢复行驶！）。" },
        { en: "Order to turn on headlights.", es: "Ordena encender las luces.", zh: "命令开大灯。" }
      ],
      answer: 0,
      explanation: "交警哨声必背：短促连续吹哨（cortos y frecuentes）= 停车！长吹一声（un toque largo）= 恢复行驶！",
      keyRule: "哨声口诀：短促连吹 = 停！一声长哨 = 走！"
    },
    {
      id: "EX-010", chapter: 3, source: "official", errorCategory: "rule",
      q: { en: "What does a flashing RED light (or two alternating flashing red lights) at a level crossing or drawbridge mean?", es: "¿Qué indica una luz roja intermitente o dos luces rojas alternativamente intermitentes?", zh: "铁路道口、开启桥或消防站出口处的「交替闪烁红灯」表示什么？" },
      options: [
        { en: "Temporary prohibition to pass; you must stop before the line.", es: "Prohibición temporal de paso; debe detenerse.", zh: "暂时禁止通行，必须停车等待！" },
        { en: "Proceed carefully if you see no train.", es: "Pasar con precaución si no ve el tren.", zh: "没看见火车可慢速通过。" },
        { en: "Only heavy trucks must stop.", es: "Solo para camiones.", zh: "只拦卡车。" }
      ],
      answer: 0,
      explanation: "交替闪烁红灯 = 绝对禁止通行（铁道栏杆即将落下/火车临近/消防车正冲出车库），必须立刻停车！",
      keyRule: "红灯不管常亮还是闪烁，都是禁止通行必须停车！"
    },
    {
      id: "EX-011", chapter: 3, source: "official", errorCategory: "rule",
      q: { en: "What does a white horizontal bar painted across a lane on a traffic light for trams/buses (horizontal vs vertical white bar) mean when the bar is HORIZONTAL?", es: "En un semáforo de franja blanca para tranvías y autobuses, ¿qué significa la franja blanca HORIZONTAL?", zh: "公交/电车专用信号灯上的「白色横杠（horizontal bar）」亮起时表示什么？" },
      options: [
        { en: "Prohibits passage, equivalent to a RED light.", es: "Prohíbe el paso en las mismas condiciones que la luz roja.", zh: "禁止通行，等同红灯！" },
        { en: "Allows going straight ahead.", es: "Permite seguir de frente (franja vertical).", zh: "允许直行（竖杠才是直行！）。" },
        { en: "Allows turning left.", es: "Permite girar a la izquierda (franja oblicua).", zh: "允许左转（斜杠才是转向！）。" }
      ],
      answer: 0,
      explanation: "白条灯秒记：横杠（—）像栏杆挡住路 = 红灯停！竖杠（|）= 直行绿灯！斜杠（/ 或 \\）= 左/右转！白条闪烁 = 等同黄灯常亮（须停）！",
      keyRule: "白条灯：横停、竖直、斜转向、闪等同黄灯！"
    },
    {
      id: "EX-012", chapter: 3, source: "official", errorCategory: "rule",
      q: { en: "What does a yellow painted grid (cuadrícula de marcas amarillas) inside an intersection remind drivers?", es: "¿Qué recuerda una cuadrícula de líneas amarillas pintada en una intersección?", zh: "路口地面画着黄色网格线（yellow box / cuadrícula amarilla），提醒驾驶员什么？" },
      options: [
        { en: "You may not enter the intersection if traffic ahead could leave you stopped inside blocking cross traffic.", es: "Recuerda la prohibición de penetrar en el cruce si previsiblemente va a quedar detenido impidiendo la circulación transversal.", zh: "前方可能堵死时严禁驶入网格内停滞阻挡横向车流！" },
        { en: "Reserved parking area for taxis.", es: "Zona de estacionamiento para taxis.", zh: "出租车停靠位。" },
        { en: "Speed limit is 20 km/h.", es: "Velocidad máxima 20 km/h.", zh: "限速 20。" }
      ],
      answer: 0,
      explanation: "黄色网格线不是新规，而是强化提醒「即使绿灯也不得在路口内堵死」！",
      keyRule: "黄网格 = 严禁入内堵死路口！"
    },
    {
      id: "EX-013", chapter: 3, source: "official", errorCategory: "rule",
      q: { en: "What does a white zigzag or white cross-hatched area (cebreado) painted on the roadway mean?", es: "¿Qué significa una zona de franjas oblicuas paralelas (cebreado) pintada en la calzada?", zh: "路面上画满白色斜纹导流线（cebreado）的区域，普通私家车可以压线或驶入吗？" },
      options: [
        { en: "No driver may enter or cross it (except vehicles obliged to use the hard shoulder if it borders the shoulder).", es: "Ningún conductor debe entrar en ella (salvo los obligados a circular por el arcén).", zh: "禁止任何机动车驶入、压线或停靠（仅被迫走路肩的慢车在紧邻路肩处例外）。" },
        { en: "Free parking zone for motorcycles.", es: "Zona de aparcamiento gratuito para motos.", zh: "摩托车免费停车区。" },
        { en: "Overtaking lane.", es: "Carril para adelantar.", zh: "超车道。" }
      ],
      answer: 0,
      explanation: "斜纹导流岛（cebreado）视同实体安全岛，普通汽车绝不能压线变道、借道超车或停靠！",
      keyRule: "白色斜纹导流线 = 禁压、禁入、禁停！"
    },
    {
      id: "EX-014", chapter: 3, source: "official", errorCategory: "rule",
      q: { en: "On an overhead gantry above lanes, what does a RED X (aspa roja) lit over a specific lane mean?", es: "En un semáforo de carril, ¿qué indica un aspa roja encendida sobre un carril?", zh: "车道上方龙门架上的「红色叉 X」亮起时，表示什么？" },
      options: [
        { en: "Prohibition to use that lane; vehicles already in it must leave it as soon as safely possible.", es: "Prohibición de ocupar ese carril; quienes circulen por él deben abandonarlo lo antes posible.", zh: "禁止占用该车道！已在该车道内的车须尽快安全变道驶离！" },
        { en: "Mandatory stop inside that lane.", es: "Detención obligatoria en ese carril.", zh: "在该车道内停车。" },
        { en: "Toll payment lane only.", es: "Carril de peaje.", zh: "收费站通道。" }
      ],
      answer: 0,
      explanation: "车道信号灯三状态：绿下箭头 ↓ = 允许走该道（不免除普通红绿灯！）；斜白/黄箭头 ↘ = 该道即将关闭，须向箭头侧变道；红叉 X = 严禁占用该道！",
      keyRule: "车道灯：绿箭可走、斜箭变道、红 X 禁入！"
    },
    {
      id: "EX-015", chapter: 3, source: "official", errorCategory: "rule",
      q: { en: "If two vertical traffic signs of the SAME priority type contradict each other (e.g., speed limit 60 and speed limit 80), which one must you obey?", es: "Si existen dos señales verticales del mismo tipo contradictorias (por ejemplo, límite 60 y límite 80), ¿cuál prevalece?", zh: "如果两块同级别的垂直标志相互矛盾（例如限速 60 和限速 80），应遵守哪一块？" },
      options: [
        { en: "The most restrictive one (60 km/h).", es: "La más restrictiva (60 km/h).", zh: "最严格的那一块（60 km/h）！" },
        { en: "The less restrictive one (80 km/h).", es: "La menos restrictiva (80 km/h).", zh: "较宽松的那一块。" },
        { en: "The average of both (70 km/h).", es: "La media de ambas (70 km/h).", zh: "取平均值。" }
      ],
      answer: 0,
      explanation: "不同级信号看优先级（警>临>灯>牌>线）；同级别信号冲突，永远遵守「最严格（más restrictiva）」的那一个！",
      keyRule: "同级信号冲突 = 从严原则（most restrictive）！"
    },
    {
      id: "EX-016", chapter: 3, source: "official", errorCategory: "rule",
      q: { en: "If a police patrol car drives BEHIND you flashing a RED light forward, what must you do?", es: "Si un vehículo policial circula detrás de usted con una luz ROJA intermitente orientada hacia delante, ¿qué debe hacer?", zh: "警车跟在你车后方，向前方不断闪烁「红色」警示灯，要求你做什么？" },
      options: [
        { en: "Pull over and stop on the right side safely, staying inside the car awaiting instructions.", es: "Detener el vehículo con seguridad en el lado derecho y permanecer en su interior siguiendo las indicaciones.", zh: "安全靠右停车并留在车内等待交警指示！" },
        { en: "Speed up to clear the lane.", es: "Acelerar para dejar el carril libre.", zh: "加速开走。" },
        { en: "Ignore it unless a siren sounds.", es: "Ignorarla si no suena la sirena.", zh: "没响警笛不用管。" }
      ],
      answer: 0,
      explanation: "警车后方闪红灯（或车顶挥红旗）= 勒令前车靠右停车接受检查！另记警车旗帜：红旗 = 道路临时封闭禁行；绿旗 = 道路恢复开放；黄旗 = 高度警惕减速！",
      keyRule: "警车旗帜：红封路、绿开放、黄警惕；后方闪红灯 = 靠右停！"
    },

    // === CH 4 & 5 Deep Drills ===
    {
      id: "EX-017", chapter: 4, source: "official", errorCategory: "rule",
      q: { en: "When exiting a motorway via a deceleration lane (carril de deceleración), when should you enter the deceleration lane?", es: "Para salir de una autopista utilizando un carril de deceleración, ¿cuándo debe entrar en dicho carril?", zh: "驶离高速公路进入减速车道时，应在什么时候变道并入减速车道？" },
      options: [
        { en: "At the very BEGINNING of the deceleration lane, BEFORE braking significantly.", es: "Lo antes posible, al PRINCIPIO del carril de deceleración, para frenar ya dentro de él.", zh: "尽早在减速车道「起点处」并入，然后再在减速车道内减速，以免阻碍主路高速车流！" },
        { en: "Brake down to 40 km/h on the motorway first, then turn in at the end.", es: "Frenar hasta 40 km/h en la autopista y entrar al final.", zh: "先在高速主路踩刹降到 40 再拐进去（极易追尾！）。" },
        { en: "Only after crossing the solid chevron area.", es: "Cruzando el cebreado final.", zh: "压过斜纹导流线再进。" }
      ],
      answer: 0,
      explanation: "高速出口安全铁律：提前靠最右道 → 在减速车道「起点」立即并入 → 进入减速道后再降速！",
      keyRule: "进减速道：起点先并入，道内再刹车！"
    },
    {
      id: "EX-018", chapter: 4, source: "official", errorCategory: "rule",
      q: { en: "Can two cyclists legally ride side-by-side (in pairs, en paralelo) on a Spanish conventional road?", es: "¿Pueden dos ciclistas circular en paralelo (en columna de a dos) por una carretera convencional?", zh: "在西班牙普通公路上，两名自行车骑手可以「两人并排（en paralelo）」骑行吗？" },
      options: [
        { en: "Yes, staying as close as possible to the right edge, EXCEPT in sections without visibility or when causing traffic build-ups (then single file).", es: "Sí, arrimándose al extremo derecho, salvo en tramos sin visibilidad o cuando formen aglomeraciones (entonces en fila de a uno).", zh: "可以！紧贴右侧两人并排合法，但在无视线弯道/坡顶或造成拥堵时须改为单列！" },
        { en: "No, cyclists must always ride strictly in single file everywhere.", es: "No, siempre en fila de a uno.", zh: "任何时候都严禁并排。" },
        { en: "Yes, even four cyclists abreast.", es: "Sí, hasta cuatro en paralelo.", zh: "最多可四人并排。" }
      ],
      answer: 0,
      explanation: "西班牙允许自行车最多「两人并排（columna de a dos）」紧贴右侧骑行，但在视线不良或造成后方排队时必须转为单列！",
      keyRule: "自行车允许靠右「两人并排」，无视线或堵车转单列（绝不可占满整条车行道）！"
    },
    {
      id: "EX-019", chapter: 5, source: "official", errorCategory: "number",
      q: { en: "What is the maximum speed limit on a conventional road (carretera convencional) for a bus or a light van/car-derived van?", es: "¿Cuál es la velocidad máxima en carretera convencional para un autobús o un derivado de turismo?", zh: "大巴车或小车改装货车在市外普通公路（carretera convencional）上的最高限速是多少？" },
      options: [
        { en: "100 km/h.", es: "100 km/h.", zh: "100 km/h。" },
        { en: "90 km/h.", es: "90 km/h.", zh: "90 km/h。" },
        { en: "80 km/h.", es: "80 km/h.", zh: "80 km/h。" }
      ],
      answer: 1,
      explanation: "普通公路限速大大简化了！现在西班牙所有普通公路只有两档：90 km/h（私家车、摩托、大巴、小车改装货车、≤3500kg房车）｜ 80 km/h（卡车、厢式货车 furgón、所有带拖车车辆）！",
      keyRule: "普通公路只有两档：90（小车/摩托/大巴）｜ 80（卡车/厢货/拖车）！"
    },
    {
      id: "EX-020", chapter: 5, source: "official", errorCategory: "number",
      q: { en: "What is the maximum speed limit on an unpaved road (unpaved rural track / vía sin pavimentar)?", es: "¿Cuál es la velocidad máxima genérica en una vía sin pavimentar?", zh: "在没有铺装柏油/水泥的「非铺装土路（vía sin pavimentar）」上，通用最高限速是多少？" },
      options: [
        { en: "30 km/h.", es: "30 km/h.", zh: "30 km/h。" },
        { en: "50 km/h.", es: "50 km/h.", zh: "50 km/h。" },
        { en: "70 km/h.", es: "70 km/h.", zh: "70 km/h。" }
      ],
      answer: 0,
      explanation: "2021 新规明确规定：西班牙所有非铺装道路（vías sin pavimentar）通用最高限速 = 30 km/h！",
      keyRule: "非铺装土路通用限速 = 30 km/h！"
    },
    {
      id: "EX-021", chapter: 5, source: "official", errorCategory: "number",
      q: { en: "What is the maximum speed limit on a motorway for a motorhome (autocaravana) with a MAM of up to 3,500 kg?", es: "¿Cuál es la velocidad máxima en autopista para una autocaravana de MMA igual o inferior a 3.500 kg?", zh: "最大总质量 ≤3,500 kg 的自行式房车（autocaravana）在高速公路最高限速是多少？" },
      options: [
        { en: "120 km/h.", es: "120 km/h.", zh: "120 km/h（与私家车相同！）。" },
        { en: "100 km/h.", es: "100 km/h.", zh: "100 km/h。" },
        { en: "90 km/h.", es: "90 km/h.", zh: "90 km/h（那是 >3,500 kg 重型房车限速！）。" }
      ],
      answer: 0,
      explanation: "房车（autocaravana）按 3,500 kg 分界：≤3,500 kg 视同私家车（高速 120 / 普通 90）；>3,500 kg 视同卡车（高速 90 / 普通 80）！",
      keyRule: "≤3.5t 房车 = 私家车限速（120/90）；>3.5t 房车 = 卡车限速（90/80）！"
    },
    {
      id: "EX-022", chapter: 5, source: "official", errorCategory: "number",
      q: { en: "What is the maximum speed limit on a conventional road for a vehicle transporting school children (transporte escolar)?", es: "¿En cuánto se reduce la velocidad máxima fuera de poblado para vehículos de transporte escolar o de mercancías peligrosas?", zh: "运载校车学生（transporte escolar）或危险品的车辆，在城外道路的最高限速须比同类车型降低多少？" },
      options: [
        { en: "Reduced by 10 km/h below the generic limit of that vehicle on interurban roads.", es: "Se reduce en 10 km/h respecto a la máxima genérica fuera de poblado.", zh: "在城外各类道路上，均比本车型常规最高限速降低 10 km/h！" },
        { en: "Reduced by 30 km/h.", es: "Se reduce en 30 km/h.", zh: "降低 30 km/h。" },
        { en: "No reduction applies.", es: "No tienen reducción.", zh: "不降速。" }
      ],
      answer: 0,
      explanation: "校车和危险品车城外均降 10 km/h（例如大巴高速原 100 → 校车 90；普通路原 90 → 校车 80）；在城区内不降速！",
      keyRule: "校车 / 危险品车：城外最高限速统一减 10 km/h！"
    },
    {
      id: "EX-023", chapter: 5, source: "official", errorCategory: "rule",
      q: { en: "When approaching an unmarked intersection without visibility in a built-up area, what must you do regarding speed?", es: "Al aproximarse a una intersección sin señalizar y sin visibilidad, ¿qué debe hacer con la velocidad?", zh: "接近无标志且视线受阻的路口时，对车速有什么法定要求？" },
      options: [
        { en: "Moderate speed and, if necessary, stop, never exceeding 50 km/h (or the lower urban limit).", es: "Moderar la velocidad y, si fuera preciso, detenerse.", zh: "主动减速控速，随时准备停车让行！" },
        { en: "Maintain constant speed so traffic flows faster.", es: "Mantener velocidad constante.", zh: "保持匀速。" },
        { en: "Sound the horn continuously and keep going.", es: "Tocar el claxon sin frenar.", zh: "一直按喇叭不减速。" }
      ],
      answer: 0,
      explanation: "接近无视线路口、斑马线、学校、公交停靠点、积水溅人路段或遇动物，都必须主动「减速并在必要时停车（moderar la velocidad y si es preciso detenerse）」！",
      keyRule: "遇斑马线/学校/动物/无视线路口 = 主动减速，随时准备停车！"
    },
    {
      id: "EX-024", chapter: 5, source: "official", errorCategory: "rule",
      q: { en: "What is the effect of DOUBLING your driving speed (e.g., from 50 to 100 km/h) on your braking distance?", es: "Si DUPLICA la velocidad (por ejemplo de 50 a 100 km/h), ¿cómo cambia la distancia de frenado?", zh: "当车速「翻倍（如 50 变 100 km/h）」时，刹车距离（braking distance）会如何变化？" },
      options: [
        { en: "It doubles (×2).", es: "Se duplica (×2).", zh: "变为 2 倍。" },
        { en: "It quadruples (increases by roughly 4 times, proportional to speed squared).", es: "Se multiplica por cuatro (×4, proporcional al cuadrado de la velocidad).", zh: "变为原来的 4 倍（动能与速度平方成正比）！" },
        { en: "It stays almost the same with modern brakes.", es: "Apenas cambia con frenos modernos.", zh: "现代刹车下几乎不变。" }
      ],
      answer: 1,
      explanation: "物理必考点：速度 ×2 → 反应距离 ×2，但刹车距离 ×4（平方关系）！",
      keyRule: "速度 ×2：反应距离 ×2，刹车距离 ×4！"
    },

    // === CH 6 & 7 Deep Drills ===
    {
      id: "EX-025", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "Where is overtaking strictly PROHIBITED as a general rule?", es: "¿En cuál de estos lugares está PROHIBIDO adelantar como norma general?", zh: "以下哪个地点通常绝对禁止超车？" },
      options: [
        { en: "At pedestrian crossings, level crossings, and intersections without priority (except overtaking two-wheeled vehicles that don't block lateral view or at very low speed).", es: "En pasos para peatones, pasos a nivel e intersecciones sin prioridad (salvo excepciones muy concretas a velocidad muy reducida).", zh: "斑马线、铁路道口及无优先权交叉路口（极少数低速超越两轮车等特例除外）！" },
        { en: "On straight two-way roads with a broken centre line.", es: "En rectas con línea discontinua.", zh: "画虚线的直路。" },
        { en: "On motorways with 3 lanes.", es: "En autopistas de 3 carriles.", zh: "三车道高速。" }
      ],
      answer: 0,
      explanation: "禁超地点清单：无视线弯道/坡顶（除非不越线）、斑马线（除非极低速能随时停）、铁路道口（除非超两轮车不挡视线）、无优先权路口（环岛/有优先权路牌/超两轮车例外）、隧道仅单车道。",
      keyRule: "斑马线/铁道口/无优先路口/单道隧道 = 原则禁超！"
    },
    {
      id: "EX-026", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "When another vehicle is overtaking you on a conventional road, what is your obligation as the driver being overtaken?", es: "Cuando otro vehículo le está adelantando, ¿qué obligación tiene usted como vehículo adelantado?", zh: "在普通公路上，当后车正在超越你时，作为被超车辆你必须怎么做？" },
      options: [
        { en: "Move closer to the right edge of the roadway and do NOT increase your speed (even slow down if a hazard arises).", es: "Ceñirse al borde derecho de la calzada y NO aumentar la velocidad (incluso disminuirla si surge peligro).", zh: "尽量靠向右侧边缘，绝不加速，若出现危险还应主动减速帮对方完成超车！" },
        { en: "Increase your speed to shorten the time spent side-by-side.", es: "Aumentar la velocidad.", zh: "加速一起跑。" },
        { en: "Turn on your left indicator to warn them.", es: "Encender el intermitente izquierdo.", zh: "打左转向灯。" }
      ],
      answer: 0,
      explanation: "被超车义务：靠右让出空间 + 绝不加速；若突然出现对向来车危险，必须主动减速（绝不斗气加速！）协助对方安全并回或放弃超车。",
      keyRule: "被超车：靠右 + 禁加速 + 遇险主动减速！"
    },
    {
      id: "EX-027", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "Can you make a U-turn (cambio de sentido) on a motorway or dual carriageway?", es: "¿Está permitido realizar un cambio de sentido en una autopista o autovía?", zh: "在高速公路（autopista / autovía）主路上可以掉头吗？" },
      options: [
        { en: "No, U-turns on motorways can ONLY be made at specially signed places (different-level exits/bridges), NEVER across the median.", es: "No, solo puede hacerse en los lugares habilitados al efecto (a distinto nivel), nunca atravesando la mediana.", zh: "不可以！只能通过专门设立的立交出口/掉头设施，严禁跨越中央隔离带掉头！" },
        { en: "Yes, through the emergency gaps in the median strip.", es: "Sí, por los pasos de mediana.", zh: "可以从隔离带应急缺口掉头（那是警车/工程车专用的！）。" },
        { en: "Yes, at night if there is no traffic.", es: "Sí, de noche sin tráfico.", zh: "半夜没车就行。" }
      ],
      answer: 0,
      explanation: "高速绝对禁止：掉头（跨隔离带）、倒车、停车（除紧急故障）、行人步行、搭便车！",
      keyRule: "高速五绝对禁止：禁倒车、禁跨隔离带掉头、禁随意停、禁行人、禁搭便车！"
    },
    {
      id: "EX-028", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "How far from a level crossing, tunnel, or underpass is stopping or parking prohibited?", es: "¿Se puede parar o estacionar en un túnel, paso inferior o paso a nivel?", zh: "在隧道、下穿通道或铁路道口内可以临停或长停吗？" },
      options: [
        { en: "Both stopping and parking are strictly prohibited.", es: "Están prohibidos tanto la parada como el estacionamiento.", zh: "临停和长停均绝对禁止！" },
        { en: "Stopping under 2 minutes is allowed.", es: "Se permite parar menos de 2 minutos.", zh: "允许临停 2 分钟以内。" },
        { en: "Allowed with hazard lights on.", es: "Permitido con luces de emergencia.", zh: "开双闪即可。" }
      ],
      answer: 0,
      explanation: "隧道、下穿通道、斑马线、自行车道、铁路道口、公交停靠区、弯道/坡顶无视线处 = 临停（parada）与长停（estacionamiento）双禁！",
      keyRule: "隧道/斑马线/铁道口/公交站/无视线弯坡 = 临停长停全禁！"
    },
    {
      id: "EX-029", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "When leaving a parked car parked on a street, how should passengers get out and which side is recommended?", es: "Al bajar de un vehículo estacionado, ¿qué precaución debe tomarse?", zh: "车辆路边停好后，驾乘人员开门下车应遵守什么安全规范？" },
      options: [
        { en: "Ensure no danger exists first, and get out on the side closest to the pavement/kerb whenever possible.", es: "Cerciorarse antes de que no existe peligro y salir preferentemente por el lado más próximo a la acera.", zh: "先确认后方无来车/自行车，尽量从靠近人行道一侧开门下车（并用远离车门的那只手「荷式开门」转身看后方）！" },
        { en: "Open the door quickly to warn cyclists.", es: "Abrir rápido para avisar a ciclistas.", zh: "猛开门提醒后方单车。" },
        { en: "Always exit into the traffic lane.", es: "Salir siempre hacia la calzada.", zh: "永远向行车道侧下车。" }
      ],
      answer: 0,
      explanation: "防「开门杀」重点保护骑行者和摩托车手：看镜确认无来车 + 尽量从人行道侧上下车！",
      keyRule: "下车前看后方防开门杀，优先从人行道侧上下车！"
    },
    {
      id: "EX-030", chapter: 7, source: "official", errorCategory: "rule",
      q: { en: "At an unmarked narrow stretch on a FLAT road where two cars of the SAME type meet and neither knows who entered first, who has priority?", es: "En un estrechamiento llano sin señalizar coinciden dos turismos iguales sin saberse quién entró primero. ¿Cuál tiene preferencia?", zh: "平地无标志窄路，两辆「同类型」私家车迎面相遇且不知谁先进入，谁享有优先权？" },
      options: [
        { en: "The one that would have to reverse the GREATER distance (or, if equal distance, the wider/heavier/longer one).", es: "El que tenga que dar marcha atrás mayor distancia (y en caso de igualdad, el de mayor anchura, longitud o MMA).", zh: "需要倒车距离更长的那辆车优先（若距离一样，再比更宽/更长/更重者优先）！" },
        { en: "The one on the right.", es: "El de la derecha.", zh: "靠右那辆。" },
        { en: "The faster vehicle.", es: "El más rápido.", zh: "开得更快那辆。" }
      ],
      answer: 0,
      explanation: "平地无标志窄路完整判断链：① 谁先进入谁优先 → ② 不知谁先入，不同车型比「谁难倒」（拖车>大巴>卡车>小车）→ ③ 同车型比「谁要倒的距离更长」→ ④ 距离一样比「更宽>更长>更重」！",
      keyRule: "同型车窄路相遇 = 倒车距离更长者优先！"
    },
    {
      id: "EX-031", chapter: 7, source: "official", errorCategory: "rule",
      q: { en: "When a group of animals or herd is crossing a road marked with a 'cattle/animals' warning sign (cañada), who has priority?", es: "Cuando un rebaño de animales cruza una vía señalizada como 'cañada', ¿quién tiene preferencia?", zh: "当牲畜群正在通过标有「cañada（牧道）」标识的道路时，谁享有优先权？" },
      options: [
        { en: "The animals (drivers must yield).", es: "Los animales.", zh: "牲畜群享有优先权，车辆必须让行！" },
        { en: "Motor vehicles always have priority over animals.", es: "Los vehículos de motor siempre.", zh: "机动车永远优先。" },
        { en: "Only if accompanied by a police officer.", es: "Solo si hay un agente.", zh: "只有交警在场才让。" }
      ],
      answer: 0,
      explanation: "动物在 3 种情况下享有优先权：① 标有「Cañada」的法定牧道；② 汽车转弯进入另一条路而动物已在过路；③ 汽车横穿路肩而动物正在路肩通行！",
      keyRule: "牧道（cañada）、转弯遇过路动物、横穿路肩遇动物 = 动物优先！"
    },

    // === CH 8, 9, 10, 11 Deep Drills ===
    {
      id: "EX-032", chapter: 8, source: "official", errorCategory: "rule",
      q: { en: "Where is the safest place to carry heavy luggage inside a passenger car?", es: "¿Dónde es más seguro transportar el equipaje pesado en un turismo?", zh: "在私家车内携带较重行李时，最安全的位置是哪里？" },
      options: [
        { en: "Inside the closed boot (trunk), well secured and evenly distributed, never loose on the rear parcel shelf.", es: "En el maletero, bien sujeto y distribuido, nunca suelto sobre la bandeja trasera.", zh: "放在封闭后备箱内固定均匀摆放，绝不散放在后排座或后窗台板上！" },
        { en: "On the rear parcel shelf behind the back seats.", es: "Sobre la bandeja trasera.", zh: "放在后排靠背上方的后窗台板上。" },
        { en: "On the roof rack even if the trunk is empty.", es: "En la baca aunque el maletero esté vacío.", zh: "即使后备箱空着也放车顶。" }
      ],
      answer: 0,
      explanation: "「大象效应（efecto elefante）」：50 km/h 急刹碰撞时，一个未固定的物体冲击力可达自身重量的 30–50 倍！后窗台板放杂物极易瞬间飞出砸伤头部！",
      keyRule: "重物放后备箱固定，绝不散放座舱/后窗台（防大象效应）！"
    },
    {
      id: "EX-033", chapter: 8, source: "official", errorCategory: "rule",
      q: { en: "How should pets (e.g., dogs) travel inside a passenger car?", es: "¿Cómo deben viajar los animales de compañía (perros) dentro de un turismo?", zh: "携带宠物狗乘车时，法律怎么要求？" },
      options: [
        { en: "Properly restrained (carrier, safety harness attached to seatbelt, or rigid dividing grid) so they cannot interfere with the driver or become projectiles.", es: "Sujetos adecuadamente (transportín, arnés homologado o rejilla divisoria) para no interferir con el conductor.", zh: "必须使用合规航空箱、安全带牵引绳或隔离网固定，绝不能自由在车内乱跑！" },
        { en: "Sitting freely on the front passenger's lap.", es: "Sueltos en el regazo del acompañante.", zh: "由副驾抱着就行。" },
        { en: "Standing between the front seats.", es: "De pie entre los asientos.", zh: "站在前排中间。" }
      ],
      answer: 0,
      explanation: "未固定的宠物既是干扰驾驶隐患，撞车时也会因巨大惯性重创车内人员和宠物自身！",
      keyRule: "宠物乘车必须使用航空箱/专用安全带/隔离网固定！"
    },
    {
      id: "EX-034", chapter: 9, source: "official", errorCategory: "rule",
      q: { en: "When is it permitted to use the horn (acoustic warning / claxon) inside built-up (urban) areas?", es: "¿Cuándo está permitido utilizar las señales acústicas (claxon) dentro de poblado?", zh: "在城区内（built-up areas），什么情况下允许按喇叭？" },
      options: [
        { en: "ONLY to avoid an imminent accident or when performing an emergency service (e.g., transporting a gravely injured person).", es: "Únicamente para evitar un posible accidente o en caso de servicio de urgencia.", zh: "仅限「避免即将发生的事故」或「紧急送医服务」时（城区内不能为超车按喇叭！）！" },
        { en: "To greet friends or alert the car ahead that the light turned green.", es: "Para saludar o avisar de que el semáforo cambió a verde.", zh: "绿灯催前车或打招呼。" },
        { en: "Before every overtake inside the city.", es: "Para advertir un adelantamiento en ciudad.", zh: "城区超车前提醒前车（那是城外公路才允许的！）。" }
      ],
      answer: 0,
      explanation: "喇叭权限区分：① 城区内 = 只能防撞 + 紧急送医；② 城外公路 = 防撞 + 紧急送医 + 窄弯超车提醒前车！另外：严禁在医院附近无故鸣笛，夜间可用闪灯代替喇叭提醒！",
      keyRule: "城区按喇叭仅限「防事故 + 紧急送医」；城外多一项「提醒超车」！"
    },
    {
      id: "EX-035", chapter: 9, source: "official", errorCategory: "rule",
      q: { en: "When your car is parked at night on the roadway or shoulder of an INSUFFICIENTLY LIT urban street (not a through-road), which lights must be left on?", es: "De noche, al estacionar en la calzada de una travesía insuficientemente iluminada, ¿qué luces debe dejar encendidas?", zh: "夜间在照明不足的穿城公路（travesía）车行道或路肩停车时，必须开启什么灯？" },
      options: [
        { en: "Position lights (or parking lights on the traffic side).", es: "Las luces de posición (o las de estacionamiento del lado de la calzada).", zh: "示廓灯（或靠行车道一侧的单边驻车灯）！" },
        { en: "Dipped headlights.", es: "Las luces de cruce.", zh: "近光灯。" },
        { en: "No lights are ever needed when parked.", es: "Ninguna luz.", zh: "不用开任何灯。" }
      ],
      answer: 0,
      explanation: "夜间在照明不足的穿城公路（travesía）停靠 = 必须开示廓灯或靠路侧的驻车灯（luces de estacionamiento）；在普通照明不足的「城区小街」停靠（非 travesía）则不强制开灯。",
      keyRule: "夜间暗路穿城公路（travesía）停靠 = 开示廓灯或单边驻车灯！"
    },
    {
      id: "EX-036", chapter: 10, source: "official", errorCategory: "rule",
      q: { en: "What is the function of the ESP (Electronic Stability Programme) system?", es: "¿Cuál es la función del sistema ESP (Control Electrónico de Estabilidad)?", zh: "车辆主动安全配置中的 ESP（电子车身稳定系统）有什么作用？" },
      options: [
        { en: "It detects skidding/loss of trajectory and selectively brakes individual wheels to help keep the vehicle on the driver's intended path.", es: "Detecta la pérdida de trayectoria (derrape) y frena selectivamente cada rueda para ayudar a mantener el rumbo.", zh: "侦测打滑失控并自动对单个车轮独立制动，帮助稳住车身防侧滑甩尾！" },
        { en: "It automatically parks the car.", es: "Aparca el coche automáticamente.", zh: "自动泊车。" },
        { en: "It increases top engine speed.", es: "Aumenta la velocidad máxima.", zh: "提高最高车速。" }
      ],
      answer: 0,
      explanation: "ESP 是最重要的主动防侧滑保命系统，与 ABS 配合工作，能大幅降低弯道与湿滑路面单车失控翻车事故！",
      keyRule: "ABS 管防抱死保转向；ESP 管防侧滑甩尾稳车身！"
    },
    {
      id: "EX-037", chapter: 10, source: "official", errorCategory: "rule",
      q: { en: "Which rear-view mirrors are MANDATORY on a standard passenger car (turismo) with unobstructed rear window visibility?", es: "¿Qué espejos retrovisores son OBLIGATORIOS en un turismo con visibilidad normal por la luneta trasera?", zh: "后窗视线正常的普通私家车，法律强制要求至少配备哪几面后视镜？" },
      options: [
        { en: "The LEFT exterior mirror and the INTERIOR central mirror (right exterior mirror becomes mandatory if the interior mirror is blocked).", es: "El espejo exterior IZQUIERDO y el espejo INTERIOR (si el interior no tiene visibilidad, será obligatorio el exterior derecho).", zh: "左侧外后视镜 + 车内中央后视镜（若后窗被货物/贴膜遮挡，则右侧外后视镜变为强制）！" },
        { en: "Only the interior mirror.", es: "Solo el interior.", zh: "只需车内后视镜。" },
        { en: "All three mirrors are always mandatory by law even when the rear window is clear.", es: "Los tres son obligatorios siempre.", zh: "三面永远都是法律强制的。" }
      ],
      answer: 0,
      explanation: "超经典冷门考点！普通私家车法定强制标配是「左外 + 内中」2 面镜子；仅当内中镜看不清后方（如拉满货/黑膜/拖房车）时，右外后视镜才变为强制！（摩托车最高速 ≤100 km/h 必配左镜，>100 km/h 必配左右双镜！）",
      keyRule: "私家车法定必配「左外 + 内中」；内中受阻则必配「右外」！"
    },
    {
      id: "EX-038", chapter: 11, source: "official", errorCategory: "rule",
      q: { en: "What is the 'submarine effect' (efecto submarino) in passive safety?", es: "¿En qué consiste el 'efecto submarino' relacionado con el cinturón de seguridad?", zh: "被动安全中的「潜艇效应（efecto submarino）」是指什么危险现象？" },
      options: [
        { en: "Sliding underneath the lap belt during a crash due to a loose belt, reclined seat, or sitting on cushions/towels.", es: "Deslizarse por debajo de la banda abdominal del cinturón en un choque por llevarlo flojo, asiento muy reclinado o cojines.", zh: "碰撞时因座椅靠背太躺、安全带太松或垫坐垫，导致人体从腰带下方滑出重伤腹部和腿部！" },
        { en: "Driving through a flooded underpass.", es: "Circular por un paso inundado.", zh: "开车冲过积水涵洞。" },
        { en: "Opening car windows underwater.", es: "Abrir ventanas bajo el agua.", zh: "水下开车窗。" }
      ],
      answer: 0,
      explanation: "防「潜艇效应」三不要：不要在座位上垫松动坐垫/毛巾、不要穿过于厚重蓬松的羽绒服系带、不要把座椅靠背放得太斜！",
      keyRule: "防潜艇效应：禁松垫、禁太躺、拉紧安全带！"
    },
    {
      id: "EX-039", chapter: 11, source: "official", errorCategory: "rule",
      q: { en: "When is wearing a homologated helmet (casco) mandatory for cyclists?", es: "¿Cuándo es obligatorio el uso del casco homologado para los ciclistas?", zh: "在西班牙，自行车骑手什么时候必须佩戴合规头盔？" },
      options: [
        { en: "Always on interurban roads for all ages, AND inside urban areas for all riders UNDER 16 years old.", es: "Siempre en vías interurbanas para todas las edades, y en vías urbanas para menores de 16 años.", zh: "城外公路所有年龄强制戴；城区内未满 16 岁强制戴！" },
        { en: "Never mandatory for bicycles.", es: "Nunca es obligatorio.", zh: "骑自行车从不强制。" },
        { en: "Only on motorways.", es: "Solo en autopistas.", zh: "仅在高速上。" }
      ],
      answer: 0,
      explanation: "自行车头盔规则：城外一律必戴（仅极陡长上坡、高温或医学证明可短时豁免）；城区内 <16 岁绝对强制戴，成年人强烈推荐！",
      keyRule: "自行车头盔：城外全员必戴，城区 <16 岁必戴！"
    },

    // === CH 12, 13, 14, 15, 16, 17 Deep Drills ===
    {
      id: "EX-040", chapter: 12, source: "official", errorCategory: "rule",
      q: { en: "When replacing a spare tyre with a temporary space-saver wheel (rueda de uso temporal / galleta), what limitations apply?", es: "Si monta una rueda de repuesto de uso temporal ('galleta'), ¿qué precauciones debe respetar?", zh: "爆胎换上非全尺寸「小备胎（space-saver / galleta）」后，必须遵守什么限制？" },
      options: [
        { en: "Respect the wheel's maximum speed (usually 80 km/h) and distance limits (usually ~200 km) and repair the regular tyre promptly.", es: "Respetar la velocidad máxima indicada (normalmente 80 km/h) y el kilometraje máximo (unos 200 km).", zh: "严格遵守标注的最高车速（通常 ≤80 km/h）与最大里程（约 200 km），尽快修补原胎！" },
        { en: "You can drive normally at 120 km/h on motorways indefinitely.", es: "Circular a 120 km/h sin límite.", zh: "可以正常跑 120 不限里程。" },
        { en: "You must deflate it slightly for comfort.", es: "Desinflarla un poco.", zh: "放掉一点气更软。" }
      ],
      answer: 0,
      explanation: "小备胎（galleta）胎压通常比正常胎高很多（约 4 bar），且限速 80 km/h、限里程约 200 km，仅用于应急开到修车店！",
      keyRule: "小备胎（galleta）：限速 80 km/h、限程约 200 km！"
    },
    {
      id: "EX-041", chapter: 12, source: "official", errorCategory: "rule",
      q: { en: "What is the purpose of the engine's catalytic converter (catalizador)?", es: "¿Cuál es la función del catalizador en el sistema de escape?", zh: "汽车排气系统中的三元催化器（catalytic converter）有什么作用？" },
      options: [
        { en: "To reduce harmful polluting exhaust gases before they are released into the atmosphere.", es: "Reducir los gases contaminantes procedentes de la combustión del motor.", zh: "催化转化并大幅降低尾气中有害污染气体排放！" },
        { en: "To cool the brake discs.", es: "Enfriar los discos de freno.", zh: "给刹车盘降温。" },
        { en: "To boost cabin air conditioning.", es: "Mejorar el aire acondicionado.", zh: "增强空调制冷。" }
      ],
      answer: 0,
      explanation: "装有三元催化器的车辆切忌「推车强行点火（arrancar empujando）」，否则未燃烧的汽油进入催化器会直接烧毁催化器！",
      keyRule: "催化器降排放；带催化器车严禁推车强行打火！"
    },
    {
      id: "EX-042", chapter: 13, source: "official", errorCategory: "rule",
      q: { en: "If the engine temperature gauge rises sharply into the RED zone while driving, what should you do?", es: "Si el indicador de temperatura del líquido refrigerante entra en la zona ROJA durante la marcha, ¿qué debe hacer?", zh: "行车途中冷却液水温表突然飙进红区报警，正确做法是什么？" },
      options: [
        { en: "Stop safely as soon as possible, switch off the engine, and NEVER open the hot radiator cap immediately (scald risk).", es: "Detenerse con seguridad, apagar el motor y NUNCA abrir el tapón del vaso de expansión en caliente.", zh: "立即安全靠边熄火降温，绝不可趁热拧开水箱盖（高温蒸汽会严重烫伤）！" },
        { en: "Keep driving faster so wind cools the engine.", es: "Acelerar para que el viento enfríe.", zh: "开更快让风吹凉。" },
        { en: "Open the radiator cap immediately and pour ice water in.", es: "Abrir el tapón al instante y echar agua fría.", zh: "立刻拧开浇冷水（爆裂烫伤！）。" }
      ],
      answer: 0,
      explanation: "发动机过热报警（红灯）：立即安全停车熄火，等彻底冷却后再检查冷却液液位，切忌趁热开盖！",
      keyRule: "水温进红区 = 立刻安全熄火，严禁趁热开水箱盖！"
    },
    {
      id: "EX-043", chapter: 14, source: "official", errorCategory: "rule",
      q: { en: "When starting the engine of a modern car on a normal morning, what is the most eco-efficient practice?", es: "Al arrancar el motor de un turismo moderno, ¿qué práctica es la más eficiente?", zh: "现代汽车早晨启动发动机后，哪种做法最省油环保？" },
      options: [
        { en: "Start WITHOUT pressing the accelerator and begin driving immediately (in diesel cars, wait a few seconds before moving).", es: "Arrancar sin pisar el acelerador e iniciar la marcha inmediatamente (en diésel esperar unos segundos).", zh: "不踩油门直接打火，汽油车立刻柔和起步（柴油车稍等几秒让机油润滑后再起步），不要原地长时间怠速热车！" },
        { en: "Idle the car in place for 10 minutes while revving the engine.", es: "Dejarlo al ralentí 10 minutos acelerando.", zh: "原地轰油门热车 10 分钟。" },
        { en: "Press the accelerator fully to the floor while turning the key.", es: "Pisar a fondo el acelerador al arrancar.", zh: "踩死油门打火。" }
      ],
      answer: 0,
      explanation: "经济驾驶标准答案：打火不踩油门，汽油车即刻轻柔起步，柴油车等几秒即可；长时间原地怠速热车既费油又加剧积碳污染！",
      keyRule: "打火不踩油门，勿长时间原地热车！"
    },
    {
      id: "EX-044", chapter: 15, source: "official", errorCategory: "rule",
      q: { en: "When does blood alcohol concentration (BAC) reach its MAXIMUM peak after having your last alcoholic drink?", es: "¿Cuándo alcanza el alcohol en sangre su pico MÁXIMO tras la última copa?", zh: "喝完最后一杯酒后，人体血液酒精浓度（BAC）通常在什么时候达到最高峰？" },
      options: [
        { en: "Immediately within 2 minutes.", es: "Inmediatamente a los 2 minutos.", zh: "2 分钟内立刻达峰。" },
        { en: "Between 30 and 90 minutes after drinking.", es: "Entre 30 y 90 minutos después de haber bebido.", zh: "饮酒后 30 至 90 分钟达到峰值！" },
        { en: "After 6 hours.", es: "A las 6 horas.", zh: "6 小时后。" }
      ],
      answer: 1,
      explanation: "饮酒后 30–90 分钟酒精吸收达最高峰，且空腹喝、喝气泡酒（啤酒/香槟/混碳酸饮料）吸收更快！代谢极慢，每小时仅降约 0.1–0.15 g/l。",
      keyRule: "酒精峰值 = 饮后 30–90 分钟；空腹/气泡酒吸收更快！"
    },
    {
      id: "EX-045", chapter: 15, source: "official", errorCategory: "rule",
      q: { en: "What is the 'tunnel effect' (efecto túnel) caused by high speed or alcohol?", es: "¿En qué consiste el 'efecto túnel' provocado por la velocidad elevada o el alcohol?", zh: "超速或饮酒导致的「隧道效应（efecto túnel）」是指什么视觉变化？" },
      options: [
        { en: "Progressive NARROWING of the driver's peripheral field of vision, making it harder to see hazards from the sides.", es: "Reducción progresiva del campo visual periférico, dificultando percibir peligros laterales.", zh: "周边余光视野急剧变窄（仿佛在隧道里看前方），难以察觉两侧冲出的行人或车辆！" },
        { en: "Temporary blindness only when entering a tunnel.", es: "Ceguera solo al entrar en túneles.", zh: "仅在进隧道时短暂看不清。" },
        { en: "Improved ability to judge distances.", es: "Mejor cálculo de distancias.", zh: "更准确判断距离。" }
      ],
      answer: 0,
      explanation: "静止时人眼视野约 180°，开到 100 km/h 时缩至约 42°，130 km/h 缩至仅约 30°——这就是高速隧道效应！",
      keyRule: "速度越快/喝酒 = 周边视野越窄（隧道效应）！"
    },
    {
      id: "EX-046", chapter: 15, source: "official", errorCategory: "rule",
      q: { en: "Which group of road users is statistically most likely to be involved in fatal accidents during weekend nights?", es: "¿Qué factor destaca en la siniestralidad vial de los conductores jóvenes?", zh: "在西班牙道路安全统计中，年轻驾驶员群体最突出的事故风险特征是什么？" },
      options: [
        { en: "Overestimation of their own driving ability, underestimation of risk, speeding, and weekend night alcohol/distractions.", es: "Sobrevaloración de su capacidad, infravaloración del riesgo, exceso de velocidad y salidas nocturnas de fin de semana.", zh: "高估自身车技、低估风险、超速及周末夜间聚会酒驾/分心！" },
        { en: "Driving too slowly on weekdays.", es: "Circular demasiado despacio entre semana.", zh: "工作日开得太慢。" },
        { en: "Wearing sunglasses during the day.", es: "Llevar gafas de sol.", zh: "白天戴墨镜。" }
      ],
      answer: 0,
      explanation: "老年人风险在于感官/反应变慢与复杂路口判断慢；年轻人风险在于过度自信、低估危险与冲动超速！",
      keyRule: "年轻人 = 过度自信+低估风险；老年人 = 感官反应变慢+复杂路口难应对。"
    },
    {
      id: "EX-047", chapter: 16, source: "official", errorCategory: "rule",
      q: { en: "When driving in DENSE FOG at night, which headlights should you use?", es: "Al circular de noche con NIEBLA ESPESA, ¿qué alumbrado debe utilizar?", zh: "夜间遇到「浓雾」天气，应该开远光灯还是近光灯+雾灯？" },
      options: [
        { en: "Dipped (short-range) headlights + rear fog light (and front fog lights if equipped); AVOID high beams because fog reflects the light back and blinds you.", es: "Luz de cruce + luz antiniebla trasera (y delanteras si dispone); evitar luces largas porque se reflejan en la niebla y deslumbran.", zh: "近光灯 + 后雾灯（有前雾灯也开）；绝不开远光灯（远光打在浓雾水滴上会形成白墙反光晃瞎自己）！" },
        { en: "High-beam headlights only to pierce through the fog.", es: "Solo luces largas para atravesar la niebla.", zh: "开远光灯穿透大雾（大错！）。" },
        { en: "Only position lights and hazard lights.", es: "Solo posición y emergencia.", zh: "只开示廓灯和双闪。" }
      ],
      answer: 0,
      explanation: "大雾天开远光灯 = 白墙反光致盲！必须开「近光灯 + 后雾灯（浓雾强制）+ 前雾灯（若有）」，降速并拉大车距！",
      keyRule: "大雾禁远光！近光 + 前后雾灯 + 降速！"
    },
    {
      id: "EX-048", chapter: 16, source: "official", errorCategory: "rule",
      q: { en: "If a rear tyre suddenly BLOWS OUT (reventón) at high speed, how should you react?", es: "Si sufre un REVENTÓN de un neumático a alta velocidad, ¿cómo debe actuar?", zh: "高速行驶中轮胎突然「爆胎（blowout / reventón）」，正确保命操作是什么？" },
      options: [
        { en: "Grip the steering wheel firmly to keep straight, gently lift off the accelerator, use engine braking, and brake softly once stabilized (NEVER slam the brakes).", es: "Sujetar firmemente el volante, soltar suavemente el acelerador, aprovechar el freno motor y frenar con suavidad al controlar el coche.", zh: "双手死握方向盘稳住直线、轻抬油门利用发动机制动减速，车身稳住后再轻点刹车，绝不猛踩急刹！" },
        { en: "Slam the brake pedal to the floor immediately.", es: "Pisar el freno a fondo al instante.", zh: "立刻一脚踩死刹车（极易翻车！）。" },
        { en: "Turn the ignition key off immediately while moving.", es: "Apagar el motor inmediatamente en marcha.", zh: "行进中立刻拧钥匙熄火（会锁死方向盘和失去刹车助力！）。" }
      ],
      answer: 0,
      explanation: "爆胎与水滑原则一致：紧握方向盘稳住方向 + 松油门靠发动机制动柔和减速 + 严禁一脚踩死急刹！",
      keyRule: "爆胎保命：紧握方向 + 松油降挡 + 轻点刹，严禁急刹！"
    },
    {
      id: "EX-049", chapter: 16, source: "official", errorCategory: "rule",
      q: { en: "After driving through a deep puddle of water, what simple safety check should you perform on your brakes?", es: "Después de atravesar un charco profundo de agua, ¿qué comprobación debe realizar con los frenos?", zh: "开车驶过较深积水路段后，应当对刹车做什么安全操作？" },
      options: [
        { en: "Tap the brake pedal gently several times while moving to dry the wet brake pads/discs by friction heat.", es: "Pisar suavemente y de forma repetida el pedal del freno para secar las pastillas y discos por fricción.", zh: "轻点几次刹车踏板，利用摩擦生热烘干潮湿的刹车片与刹车盘！" },
        { en: "Avoid touching the brakes for the next 10 km.", es: "No tocar el freno en los siguientes 10 km.", zh: "接下来 10 公里都不要碰刹车。" },
        { en: "Pull the handbrake hard at 80 km/h.", es: "Tirar del freno de mano a 80 km/h.", zh: "80 时速猛拉手刹。" }
      ],
      answer: 0,
      explanation: "涉水后刹车片沾水导致制动力大幅下降，轻轻点踩几脚刹车即可快速摩擦烘干恢复制动力！",
      keyRule: "涉水后轻点几次刹车 = 摩擦烘干刹车片！"
    },
    {
      id: "EX-050", chapter: 17, source: "official", errorCategory: "rule",
      q: { en: "If you witness a traffic accident where emergency services have NOT yet arrived, are you legally obliged to stop and help?", es: "Si presencia un accidente de tráfico en el que aún no hay ayuda organizada, ¿está legalmente obligado a detenerse y auxiliar?", zh: "如果你路过一起尚未有救援人员到达的交通事故，法律上你有义务停车施救或报警吗？" },
      options: [
        { en: "Yes, failing to assist when you can do so without risk is a crime (omisión del deber de socorro) in the Spanish Penal Code.", es: "Sí, no auxiliar pudiendo hacerlo sin riesgo propio constituye un delito de omisión del deber de socorro.", zh: "有强制法定义务！在自身无危险前提下见死不救构成西班牙《刑法》中的「不施救罪」！若现场已有充分救援则不要停车围观添堵。" },
        { en: "No, only if you were directly involved in the crash.", es: "No, solo si estuvo implicado directamente.", zh: "没撞到自己就不用管。" },
        { en: "Only doctors and police are obliged to stop.", es: "Solo médicos y policías.", zh: "只有医生和警察有义务。" }
      ],
      answer: 0,
      explanation: "西班牙刑法明确惩罚「不施救罪（omisión del deber de socorro）」！记住区分：无人施救时必须停车按 PAS 协助；若现场已有警车/救护车或充分救援，则切勿减速拍照围观造成二次拥堵！",
      keyRule: "现场无人救 = 必须按 PAS 帮忙（否则触犯刑法）；已有救援 = 快速通过不围观！"
    },
    {
      id: "EX-051", chapter: 17, source: "official", errorCategory: "rule",
      q: { en: "In a tunnel, your vehicle catches fire and cannot be driven out. What must you do?", es: "Si su vehículo se incendia dentro de un túnel y no puede sacarlo al exterior, ¿qué debe hacer?", zh: "在隧道内车辆突然起火且无法开出隧道时，正确逃生步骤是什么？" },
      options: [
        { en: "Pull to the right, switch off engine, leave keys in ignition and doors UNLOCKED, and evacuate all occupants on foot towards the nearest emergency exit (opposite to smoke).", es: "Arrimar a la derecha, apagar el motor, dejar las llaves puestas y puertas sin cerrar con llave, y evacuar a pie hacia la salida de emergencia más cercana en sentido contrario al humo.", zh: "靠右停稳、熄火、车钥匙留在点火开关上且不锁车门（方便消防员挪车！），所有人迎着无烟方向步行撤离至最近应急出口！" },
        { en: "Lock the car tightly, take the keys, and wait inside the car for firefighters.", es: "Cerrar el coche con llave y esperar dentro.", zh: "锁好车门留在车内等消防员。" },
        { en: "Reverse back out of the tunnel.", es: "Salir marcha atrás del túnel.", zh: "在隧道里倒车退出去。" }
      ],
      answer: 0,
      explanation: "隧道失火逃生必考细节：熄火 + 留钥匙在车上 + 不锁车门（让救援人员能移车），绝不留在车内，逆着浓烟方向步行找绿色应急逃生门！",
      keyRule: "隧道起火：熄火、留钥匙、不锁门、逆烟步行逃生！"
    },
    {
      id: "EX-052", chapter: 17, source: "official", errorCategory: "rule",
      q: { en: "When calling 112 after a traffic crash, what critical information should you provide FIRST?", es: "Al llamar al 112 tras un accidente de tráfico, ¿qué información esencial debe comunicar?", zh: "发生事故拨打欧盟统一急救电话 112 时，最核心必须报告哪些信息？" },
      options: [
        { en: "Exact location (road number, km marker, direction), number and state of injured victims, special hazards (fire/trapped/hazmat), and DO NOT hang up until told.", es: "Lugar exacto (carretera, punto kilométrico, sentido), número y estado de los heridos, peligros especiales y no colgar hasta que lo indiquen.", zh: "精准地点（公路编号/公里桩/方向）、伤员人数与伤情、特殊危险（起火/被困/危化品），且等接线员允许再挂断！" },
        { en: "Only your full insurance policy number.", es: "Solo el número de póliza del seguro.", zh: "只报保险单号。" },
        { en: "Hang up immediately after saying 'accident' so the line stays free.", es: "Colgar rápido tras decir 'accidente'.", zh: "喊一声车祸马上挂断。" }
      ],
      answer: 0,
      explanation: "报 112 四要素：精准位置 + 伤员人数伤情 + 现场隐患（起火/漏油/困人）+ 绝不先挂电话！另记 112 全欧盟免费且没插 SIM 卡/无信号（只要有任一运营商覆盖）都能拨通！",
      keyRule: "112 免费全欧盟通用：报位置、报人数伤情、报隐患、等对方让挂再挂！"
    },

    // === More High-Yield Official DGT Scenarios (Mixed Ch 1–17) ===
    {
      id: "EX-053", chapter: 4, source: "official", errorCategory: "rule",
      q: { en: "When approaching a level crossing (paso a nivel) whose barriers are in motion or closed, what must you do?", es: "Al llegar a un paso a nivel con las barreras en movimiento o cerradas, ¿qué debe hacer?", zh: "接近栏杆正在放下或已关闭的铁路道口时，必须停在哪里？" },
      options: [
        { en: "Stop one behind the other in your lane behind the stop line/barriers, never overtaking or weaving around half-barriers.", es: "Detenerse uno detrás de otro en su carril correspondiente, sin adelantar ni sortear semibarreras.", zh: "在本车道内依次排队停稳，绝不超车或绕过半栏杆强闯！" },
        { en: "Weave around the half-barrier if you cannot see a train.", es: "Esquivar la semibarrera si no se ve el tren.", zh: "看不见火车就绕过半栏杆开过去。" },
        { en: "Stop directly on top of the rails to check both sides.", es: "Detenerse sobre las vías para mirar.", zh: "停在铁轨上左右看。" }
      ],
      answer: 0,
      explanation: "铁路道口绝对红线：栏杆在动或红灯闪 = 依次排队停在本道；若万一车抛锚在铁轨上，立刻让所有人下车远离铁轨，再设法挪车或挥手警示火车！",
      keyRule: "铁道口熄火困轨：第一时间全员弃车逃离铁轨！"
    },
    {
      id: "EX-054", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "When turning RIGHT from a two-way street into another road, where must you position your vehicle beforehand?", es: "Para girar a la DERECHA en una vía de doble sentido, ¿dónde debe colocarse previamente?", zh: "在双向道路准备向右转弯时，应提前将车靠向哪一侧？" },
      options: [
        { en: "As close as possible to the right-hand edge of the roadway.", es: "Lo más cerca posible del borde derecho de la calzada.", zh: "尽量靠向车行道最右侧边缘！" },
        { en: "Close to the centre line to take a wide turn.", es: "Cerca del eje central.", zh: "靠向道路中线。" },
        { en: "In the opposite lane.", es: "En el carril contrario.", zh: "借用对向车道。" }
      ],
      answer: 0,
      explanation: "转向选位总表：① 右转 = 靠最右边缘；② 左转（单行道）= 靠最左边缘；③ 左转（双向两车道）= 紧靠道路中央分界线左侧（不越入对向）；④ 左转（双向三车道）= 占用中央车道！",
      keyRule: "右转靠最右；左转单行靠最左、双向两道靠中线、双向三道走中道！"
    },
    {
      id: "EX-055", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "On a two-way road with THREE lanes separated by broken lines (no overhead lane lights), what is the CENTRAL lane used for?", es: "En una calzada de doble sentido con TRES carriles separados por marcas discontinuas, ¿para qué se utiliza el carril central?", zh: "双向三车道（虚线分隔、无龙门架车道灯）的普通公路上，正中间那条车道专门用来做什么？" },
      options: [
        { en: "ONLY for overtaking and turning left (never for continuous cruising).", es: "Únicamente para realizar adelantamientos y cambios de dirección a la izquierda.", zh: "仅用于「超车」和「向左转弯」，平时绝不可持续占用巡航！" },
        { en: "Normal cruising for fast cars.", es: "Circular normalmente con coches rápidos.", zh: "快车日常巡航。" },
        { en: "Parking.", es: "Estacionamiento.", zh: "临时停车。" }
      ],
      answer: 0,
      explanation: "双向三车道（doble sentido y tres carriles）超经典考点：平时只走最右道，中间车道仅供双向车辆「超车」和「左转」临时借用！",
      keyRule: "双向三车道中道 = 仅限超车 + 左转！"
    },
    {
      id: "EX-056", chapter: 5, source: "official", errorCategory: "number",
      q: { en: "What is the maximum speed limit on a conventional road with physical separation of both directions where the road authority raises the limit for cars?", es: "En una carretera convencional con separación física de ambos sentidos de circulación, ¿hasta qué velocidad puede el titular fijar el límite para turismos y motos?", zh: "双向之间设有「物理中央隔离带」的普通公路，道路管理方最高可将私家车/摩托限速提升至多少？" },
      options: [
        { en: "Up to 100 km/h.", es: "Hasta 100 km/h.", zh: "最高可设为 100 km/h（需有明确 100 标牌）！" },
        { en: "Up to 120 km/h.", es: "Hasta 120 km/h.", zh: "120 km/h。" },
        { en: "Never above 80 km/h.", es: "Nunca más de 80 km/h.", zh: "绝不能超 80。" }
      ],
      answer: 0,
      explanation: "普通公路默认 90 km/h；仅当双向有「物理隔离带（separación física）」且立牌明示时，私家车和摩托最高可提至 100 km/h！",
      keyRule: "普通路有物理隔离+立牌 = 小车/摩托最高可至 100 km/h！"
    },
    {
      id: "EX-057", chapter: 9, source: "official", errorCategory: "rule",
      q: { en: "When a vehicle uses its emergency hazard warning lights (luces de emergencia) while moving on a motorway to warn of sudden heavy congestion ahead, is that correct?", es: "Al circular por autopista y encontrar una retención brusca delante, ¿es correcto advertir con las luces de emergencia o frenadas reiteradas?", zh: "在高速上突然遭遇前方大堵车需要急剧减速时，开启双闪（或反复轻点刹车灯）提醒后车正确吗？" },
      options: [
        { en: "Yes, it is recommended/permitted to warn following drivers of sudden deceleration or traffic jams.", es: "Sí, para advertir de la reducción considerable de velocidad o retención.", zh: "正确！可用双闪或多次轻点刹车灯提醒后车防追尾！" },
        { en: "No, hazard lights can only be used when the car is completely broken down.", es: "No, solo en averías.", zh: "不可以，只有坏车才能开。" },
        { en: "You should switch off all lights instead.", es: "Apagar todas las luces.", zh: "应关掉所有灯。" }
      ],
      answer: 0,
      explanation: "高速突遇急剧降速或堵车，开启双闪或连续轻点刹车灯提醒后车是标准安全规范！",
      keyRule: "高速突遇堵车急降速 = 开双闪或连点刹车灯警示后车！"
    },
    {
      id: "EX-058", chapter: 10, source: "official", errorCategory: "rule",
      q: { en: "What is the purpose of daytime running lights (DRL / luces de conducción diurna)?", es: "¿Para qué sirven las luces de conducción diurna (DRL)?", zh: "汽车日间行车灯（DRL）的主要作用是什么？能否在夜间或隧道内替代近光灯？" },
      options: [
        { en: "They make the vehicle more visible during the day, but they do NOT replace dipped headlights at night, in tunnels, or in bad weather (rear lights are usually off).", es: "Hacen más visible al vehículo de día, pero NO sustituyen a la luz de cruce de noche, en túneles ni con mal tiempo.", zh: "提高白天车辆可见度，但绝不能在夜间、隧道或恶劣天气替代近光灯（因为尾灯通常不亮）！" },
        { en: "They fully replace dipped headlights inside tunnels.", es: "Sustituyen a las de cruce en túneles.", zh: "可在隧道内直接替代近光灯。" },
        { en: "They illuminate the road 100 metres ahead at night.", es: "Iluminan 100 metros de noche.", zh: "夜间可照亮 100 米。" }
      ],
      answer: 0,
      explanation: "超高频现代考点！开日行灯时车尾示廓灯往往是黑的，所以进隧道、夜间、雨雾天气绝不能只靠 DRL，必须手动或确认自动切换至近光灯！",
      keyRule: "日行灯 DRL 仅白天增可见，夜间/隧道/雨雾必开近光灯！"
    },
    {
      id: "EX-059", chapter: 15, source: "official", errorCategory: "rule",
      q: { en: "What is the consequence of refusing to take a breathalyzer or drug test when requested by a traffic police officer?", es: "¿Qué consecuencia tiene negarse a realizar las pruebas de alcoholemia o drogas requeridas por un agente?", zh: "拒绝配合交警进行的酒精或毒品检测，会面临什么法律后果？" },
      options: [
        { en: "It is a serious crime in the Penal Code (prison + licence ban) AND carries a 6-point deduction + fine.", es: "Es un delito contra la seguridad vial en el Código Penal (prisión y privación del derecho a conducir) y conlleva pérdida de 6 puntos.", zh: "直接构成西班牙《刑法》刑事犯罪（可判监禁与吊销驾照）并扣 6 分！" },
        { en: "Only a small €100 administrative fine.", es: "Solo una multa leve de 100 €.", zh: "仅罚 100 欧元。" },
        { en: "Nothing happens if you feel sober.", es: "No pasa nada si está sobrio.", zh: "只要自觉清醒就没事。" }
      ],
      answer: 0,
      explanation: "千万别拒绝吹气！在西班牙，机动车/轻便摩托驾驶人拒测（CP Art. 383）直接构成刑事犯罪并扣 6 分（注：自行车/VMP 骑手拒测属行政罚款 €1,000，不扣驾照分、不构刑法拒测罪）！",
      keyRule: "机动车/轻摩拒测 = 刑法犯罪（CP Art. 383）+ 扣 6 分；单车/VMP 拒测 = 行政罚 €1,000。"
    },
    {
      id: "EX-060", chapter: 16, source: "official", errorCategory: "rule",
      q: { en: "Under the 2026 DGT winter road alert system (Instrucción MOV 2026/30), what does the ORANGE snow level (nivel naranja) mean?", es: "Según el sistema vigente de vialidad invernal de la DGT (Instrucción MOV 2026/30), ¿qué implica el nivel NARANJA por nieve?", zh: "按 2026 年 DGT 冬季雪天管制新规（取消绿级），「橙色级别（nivel naranja）」有何规定？" },
      options: [
        { en: "Heavy trucks (>3,500 kg) are prohibited; passenger cars and buses may circulate at a maximum speed of 60 km/h.", es: "Prohibido el paso a camiones (>3.500 kg); turismos y autobuses pueden circular a un máximo de 60 km/h.", zh: "禁止 >3,500 kg 重卡通行；私家车和大巴最高限速 60 km/h！" },
        { en: "All cars must fit snow chains and max speed is 30 km/h.", es: "Obligatorias cadenas y máximo 30 km/h (nivel rojo).", zh: "必须装防滑链且限速 30（那是红色级别！）。" },
        { en: "Road is completely closed to all traffic.", es: "Carretera cortada (nivel negro).", zh: "道路完全封锁（那是黑色级别！）。" }
      ],
      answer: 0,
      explanation: "DGT 2026 冬季新规（Instrucción MOV 2026/30）已取消旧制绿色等级，对齐 AEMET 改为白（正常）→ 黄（高速 100/普通 80，>3.5t 卡车靠右禁超）→ 橙（60 km/h，禁重卡）→ 红（30 km/h，必装防滑链/雪地胎，禁卡车大巴）→ 黑（封路）。另高速积雪全车靠右禁超！",
      keyRule: "2026 雪天新四色：黄(100/80) → 橙(60禁重卡) → 红(30必防滑链) → 黑(封路)！"
    },
    {
      id: "EX-061", chapter: 2, source: "official", errorCategory: "rule",
      q: { en: "What is the Spanish 'Distintivo Ambiental' (DGT eco-sticker) with a BLUE circle and '0' (Cero Emisiones) for?", es: "¿Qué vehículos llevan el distintivo ambiental AZUL '0 Emisiones' de la DGT?", zh: "西班牙 DGT 的蓝色「0 排放（Cero Emisiones）」环保贴纸颁发给哪类车？贴在前挡风玻璃哪里？" },
      options: [
        { en: "Battery electric vehicles (BEV), fuel-cell vehicles, and plug-in hybrids with ≥40 km electric range; placed on the bottom-right inside of the windscreen.", es: "Eléctricos puros (BEV), pila de combustible e híbridos enchufables con ≥40 km de autonomía eléctrica; se coloca en el ángulo inferior derecho del parabrisas.", zh: "纯电车、燃料电池车及纯电续航 ≥40 km 的插电混动车；贴在前风挡「右下角」！" },
        { en: "All diesel cars built after 2006.", es: "Todos los diésel desde 2006.", zh: "2006 年后所有柴油车。" },
        { en: "Placed on the top-right corner instead of the ITV sticker.", es: "En el ángulo superior derecho.", zh: "贴在前风挡右上角（右上角是 ITV 贴纸！）。" }
      ],
      answer: 0,
      explanation: "环保贴纸四档：蓝 0（纯电/插混≥40km）> 蓝绿 ECO（普通混动/燃气）> 绿 C > 黄 B。贴纸位置：环保贴 = 前右下；ITV 贴 = 前右上；新手 L 牌 = 后左上！",
      keyRule: "挡风玻璃贴纸定位：ITV 前右上 ｜ 环保贴 前右下 ｜ L牌 后左上！"
    },
    {
      id: "EX-062", chapter: 10, source: "official", errorCategory: "rule",
      q: { en: "What does the ADAS system known as AEB (Autonomous Emergency Braking) do?", es: "¿Qué hace el sistema ADAS denominado AEB (Frenado Autónomo de Emergencia)?", zh: "ADAS 中的 AEB（自动紧急制动系统）有什么功能？" },
      options: [
        { en: "Detects an imminent collision with a vehicle, pedestrian, or cyclist, alerts the driver, and applies the brakes automatically if the driver fails to react.", es: "Detecta una colisión inminente, alerta al conductor y aplica los frenos automáticamente si este no reacciona.", zh: "探测到即将碰撞车辆/行人/单车时先预警，若司机未反应则自动施加制动减缓或避免碰撞！" },
        { en: "Turns on the high-beam lights automatically.", es: "Enciende las luces largas.", zh: "自动开远光灯。" },
        { en: "Keeps fuel consumption under 4 litres.", es: "Limita el consumo.", zh: "限制油耗。" }
      ],
      answer: 0,
      explanation: "AEB = 自动紧急制动，常与行人/单车识别结合，是欧盟新车强制标配的 ADAS 核心主动安全系统。",
      keyRule: "AEB = 自动紧急制动（先预警，不反应就自动刹车）！"
    },
    {
      id: "EX-063", chapter: 12, source: "dgt2026", errorCategory: "rule", signId: "V-16",
      q: { en: "Where must the connected V-16 emergency beacon be placed when a passenger car breaks down?", es: "¿Dónde debe colocarse la baliza luminosa V-16 conectada en caso de avería en un turismo?", zh: "【2026 新规】私家车发生故障时，V-16 联网警示灯应放在车辆的什么位置？" },
      options: [
        { en: "On the highest possible point of the immobilized vehicle (the roof), placed from inside without stepping onto the roadway.", es: "En la parte más alta posible del vehículo inmovilizado (el techo), colocándola desde el interior sin bajar a la calzada.", zh: "吸附在故障车辆最高处（车顶），直接在车内摇下车窗伸手放上，避免下车被撞风险！" },
        { en: "50 metres behind the car on the asphalt.", es: "A 50 metros detrás del coche en el asfalto.", zh: "放在车后 50 米的路面上（那是已被淘汰的旧三角牌做法！）。" },
        { en: "Inside the closed glovebox.", es: "Dentro de la guantera cerrada.", zh: "关在手套箱里。" }
      ],
      answer: 0,
      explanation: "V-16 取代三角牌的最大意义就是「免下车走 50 米放牌」从而大幅减少高速二次撞人死亡！放车顶最高处（若车顶无法吸附，可吸附在车门上方最高金属处），可见距离达 1 公里！",
      keyRule: "V-16 警示灯：车内伸手吸车顶最高处，360° 可见 1 公里并自动连 DGT 3.0！"
    },
    {
      id: "EX-064", chapter: 4, source: "official", errorCategory: "rule",
      q: { en: "When a traffic jam forms on a motorway, what must vehicles do to allow emergency vehicles to pass?", es: "Cuando se produce una retención o atasco en una autopista, ¿qué deben hacer los conductores respecto a los vehículos de emergencia?", zh: "高速公路发生严重堵车时，各车道车辆应如何主动预留「应急救援通道」？" },
      options: [
        { en: "Vehicles in the left lane pull towards the left edge and vehicles in the right lane pull towards the right edge, leaving a clear central emergency corridor.", es: "Apartarse hacia los laterales (carril izquierdo a la izquierda y derecho a la derecha) formando un pasillo central de emergencia.", zh: "左侧车道车靠左、右侧车道车靠右，在中间让出一条畅通的应急救援走廊！" },
        { en: "Drive along the hard shoulder to bypass the jam.", es: "Circular por el arcén para adelantar el atasco.", zh: "走应急路肩加塞绕过堵车。" },
        { en: "Turn around and exit via the entrance ramp.", es: "Dar la vuelta y salir por la entrada.", zh: "掉头逆行退出高速。" }
      ],
      answer: 0,
      explanation: "高速堵车应急走廊（pasillo de emergencia）是欧盟与西班牙 DGT 新近大力强调的救命规范：左道靠左、右道靠右，中间通救护/消防车！",
      keyRule: "高速大堵车：左靠左、右靠右，中间让出救援走廊！"
    },
    {
      id: "EX-065", chapter: 15, source: "official", errorCategory: "rule",
      q: { en: "Can the driver of a car smoke while driving in Spain?", es: "¿Está expresamente prohibido fumar mientras se conduce un turismo particular en España?", zh: "目前西班牙交规是否明文禁止私家车司机边开车边抽烟？" },
      options: [
        { en: "Not expressly prohibited by itself, BUT it is strongly discouraged and punishable if it distracts you (throwing a cigarette butt out the window costs 6 points and €500!).", es: "No está prohibido expresamente, pero distrae gravemente y arrojar una colilla a la vía conlleva 6 puntos y 500 €.", zh: "本身未单独明文禁烟，但点烟分心可被罚款；而「向窗外扔烟头」直接重罚 500 欧 + 扣 6 分！" },
        { en: "Yes, smoking carries an automatic 6-point deduction.", es: "Sí, siempre quita 6 puntos.", zh: "抽烟本身就自动扣 6 分。" },
        { en: "It is encouraged to stay awake.", es: "Se recomienda para no dormirse.", zh: "推荐用来提神。" }
      ],
      answer: 0,
      explanation: "DGT 经典区分题！点烟约分心 4 秒（100 km/h 盲开超 110 米），强烈不建议；而「往路边扔烟头（arrojar colillas）」在 2022 新规升级为扣 6 分 + 500 欧重罚！",
      keyRule: "开车抽烟高度分心；向窗外扔烟头 = 扣 6 分 + 罚 500 欧！"
    },
    {
      id: "EX-066", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "When overtaking a two-wheeled vehicle (bicycle, moped, or motorcycle) or pedestrian INSIDE an urban area, what lateral distance must you leave?", es: "Al adelantar a un peatón, ciclo o vehículo de dos ruedas DENTRO de poblado, ¿qué separación lateral debe dejar?", zh: "在「城区内」超越行人、自行车或两轮摩托车时，必须保持怎样的横向安全距离？" },
      options: [
        { en: "A lateral margin proportional to speed and road width/characteristics (whereas outside built-up areas it is a mandatory minimum of 1.5 metres).", es: "Un margen lateral proporcional a la velocidad y anchura de la vía (fuera de poblado, mínimo 1,5 metros).", zh: "与车速和路宽相适应的安全横向距离（在城外公路才硬性规定至少 1.5 米）！" },
        { en: "Always exactly 3 metres.", es: "Siempre exactamente 3 metros.", zh: "永远精确 3 米。" },
        { en: "30 centimetres is enough.", es: "Basta con 30 centímetros.", zh: "30 厘米就够。" }
      ],
      answer: 0,
      explanation: "精准区分城内 vs 城外超车横向距离：城外（fuera de poblado）超两轮车/行人/动物 = 硬性 ≥1.5 米；城内（dentro de poblado）= 与车速和路宽相匹配的安全比例距离（proporcional）！",
      keyRule: "超单车/摩托/行人：城外硬性 ≥1.5m；城内「与车速路宽成比例的安全距」！"
    },
    {
      id: "EX-067", chapter: 7, source: "official", errorCategory: "rule",
      q: { en: "When exiting a private garage, petrol station, or unpaved path onto a public road, who has priority?", es: "Al salir de un garaje privado, gasolinera o camino privado para incorporarse a una vía pública, ¿quién tiene prioridad?", zh: "从私人车库、加油站或私家小路驶出汇入公共道路时，谁享有优先权？" },
      options: [
        { en: "All users already circulating on the public road (including pedestrians on the sidewalk and cyclists).", es: "Todos los usuarios que circulan por la vía pública (incluidos peatones en la acera y ciclistas).", zh: "公共道路上的所有使用者（含人行道上的行人、自行车与机动车辆）均享有优先权，你必须让行！" },
        { en: "The vehicle exiting the garage if it enters from the right.", es: "El coche que sale del garaje.", zh: "从右侧驶出车库的车优先。" },
        { en: "Whoever honks first.", es: "Quien toque el claxon.", zh: "先按喇叭者优先。" }
      ],
      answer: 0,
      explanation: "从私家车库/加油站/路边起步汇入车流属于「Incorporación（汇入交通）」，无论在左还是在右，必须无条件让行公共道路上的一切车辆与人行道行人！",
      keyRule: "任何汇入（车库/加油站/路边起步）= 必须让行主路所有车和人行道行人！"
    },
    {
      id: "EX-068", chapter: 10, source: "official", errorCategory: "rule",
      q: { en: "When should you check and adjust tyre air pressure?", es: "¿Cuándo debe comprobarse la presión de inflado de los neumáticos?", zh: "应当在什么时候检查和补充轮胎气压？" },
      options: [
        { en: "When the tyres are COLD (before driving or after <3 km at low speed), roughly every 15–30 days and before long trips (including the spare wheel).", es: "Con los neumáticos en FRÍO, periódicamente (cada 15-30 días) y antes de viajes largos, sin olvidar la rueda de repuesto.", zh: "必须在「冷胎（en frío）」状态下检查（每月或每两周及长途前），且别忘检查备胎！" },
        { en: "Immediately after driving 200 km at 120 km/h on a hot motorway.", es: "Justo después de circular 200 km por autopista.", zh: "刚跑完 200 公里高速趁热测（热胎气压虚高，放气会导致严重欠压！）。" },
        { en: "Only once a year at the ITV inspection.", es: "Solo una vez al año.", zh: "一年测一次即可。" }
      ],
      answer: 0,
      explanation: "热胀冷缩原理：高速行驶后胎内空气膨胀气压虚高，若趁热放气冷却后会严重胎压不足！必须冷胎测压，满载跑高速时按车门柱标签适当提高后轮气压。",
      keyRule: "测胎压必须「冷胎（en frío）」，别忘备胎！"
    },
    {
      id: "EX-069", chapter: 16, source: "official", errorCategory: "rule",
      q: { en: "Why is driving at DUSK (sunset) or DAWN (sunrise) particularly hazardous?", es: "¿Por qué la conducción al atardecer o al amanecer (crepúsculo) resulta especialmente peligrosa?", zh: "为什么清晨日出或傍晚日落（黄昏微光时段）开车特别危险？" },
      options: [
        { en: "Low sun glare, shifting contrast, and eyes taking time to adapt; you should switch on dipped headlights early to be seen.", es: "El sol bajo deslumbra, cambia el contraste y la vista tarda en adaptarse; conviene encender pronto la luz de cruce.", zh: "低角度阳光刺眼炫目、明暗反差剧变且人眼适应慢，应提早开启近光灯让他人看见你！" },
        { en: "Traffic lights turn off automatically at dusk.", es: "Los semáforos se apagan.", zh: "黄昏时红绿灯自动关闭。" },
        { en: "Speed limits drop by half automatically.", es: "Los límites bajan a la mitad.", zh: "限速自动减半。" }
      ],
      answer: 0,
      explanation: "微光时段（crepúsculo）提前开启近光灯，并用遮阳板+清洁前风挡减少逆光炫目！",
      keyRule: "日出日落微光炫目 = 提早开近光灯、清洁风挡！"
    },
    {
      id: "EX-070", chapter: 11, source: "official", errorCategory: "rule",
      q: { en: "Why should children NEVER be carried in an adult's arms in a car, even at 30 km/h?", es: "¿Por qué NUNCA debe viajar un niño en brazos de un adulto en un turismo, incluso a baja velocidad?", zh: "为什么即使在 30–50 km/h 低速下，也绝不能让大人抱着儿童乘车？" },
      options: [
        { en: "In a sudden stop or crash, the adult's arms cannot hold the multiplied inertial weight of the child AND the adult's body can crush the child against the dashboard.", es: "En un frenazo o impacto es imposible sujetar su peso multiplicado por la inercia y el adulto puede aplastarlo.", zh: "急刹撞击瞬间儿童惯性重量激增数十倍，大人根本抱不住，反而可能飞出或被大人身体挤压重伤！" },
        { en: "It is only illegal on motorways, not in the city.", es: "Solo está prohibido en autopista.", zh: "仅在高速才违法。" },
        { en: "Only because it wrinkles the seatbelt.", es: "Solo porque arruga el cinturón.", zh: "只是会把安全带弄皱。" }
      ],
      answer: 0,
      explanation: "任何道路、任何短途，儿童绝不能由大人怀抱，也绝不能与大人共用一条安全带！",
      keyRule: "严禁怀抱儿童、严禁大人小孩共用一条安全带！"
    }
  ];

  window.DGT_DATA.QUESTIONS.push(...BANK_C);
})();
