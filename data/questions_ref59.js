// All 59 Authentic Real-Exam Trap Questions from tensam/driving-test-notes (Trilingual EN / ES / ZH)
window.DGT_DATA = window.DGT_DATA || {};
window.DGT_DATA.QUESTIONS = window.DGT_DATA.QUESTIONS || [];

(function () {
  const REF59 = [
    {
      id: "REF-001", chapter: 2, source: "ref59", errorCategory: "rule", signId: "V-13",
      q: {
        en: "If you have had licence B for more than one year and now you obtain licence A2, are you required to display the L-plate on your motorcycle?",
        es: "Si tiene el permiso de la clase B desde hace más de un año y ahora obtiene el permiso A2, ¿debe llevar la placa L en su motocicleta?",
        zh: "如果你持有 B 照已满一年，现在新考取了 A2 摩托车驾照，你需要在摩托车上挂新手 L 牌吗？"
      },
      options: [
        { en: "No.", es: "No.", zh: "不需要。" },
        { en: "Yes, in the front for one year.", es: "Sí, en la parte delantera durante un año.", zh: "需要，挂在车头一年。" },
        { en: "Yes, in the rear for one year.", es: "Sí, en la parte trasera durante un año.", zh: "需要，挂在车尾一年。" }
      ],
      answer: 0,
      trapHint: "more than one year",
      explanation: "L 牌（V-13）义务仅针对首本驾照未满 1 年的新手司机。既然你持有 B 照已经超过 1 年，就不再属于 L 牌新手，增驾 A2 不会重新计算新手期！",
      keyRule: "L 牌（1年）和酒精新手期（2年）都从「第一本驾照」起算，增驾其他车型绝不重置。",
      vocab: [{ en: "L-plate (V-13)", es: "placa L (V-13)", zh: "新手L牌" }]
    },
    {
      id: "REF-002", chapter: 4, source: "ref59", errorCategory: "trap", signId: "P-22",
      q: {
        en: "Is it correct for a group of cyclists to ride on the right-hand side of the road, in single file?",
        es: "¿Es correcto que un grupo de ciclistas circule por el lado derecho de la calzada en fila de a uno?",
        zh: "一群骑自行车的人在道路右侧排成单列骑行，这样做正确吗？"
      },
      options: [
        { en: "Yes, but they could take up the whole right-hand lane.", es: "Sí, aunque podrían ocupar todo el carril derecho.", zh: "正确，而且他们可以占据整个右侧车道。" },
        { en: "Yes.", es: "Sí.", zh: "正确。" },
        { en: "No.", es: "No.", zh: "不正确。" }
      ],
      answer: 1,
      trapHint: "whole right-hand lane",
      explanation: "骑行者靠右侧尽量贴近边缘单列骑行是完全合法的。选项 A 多加了一句错误授权（自行车不能随便占据整个右车道），属于典型的「前对后错」陷阱！",
      keyRule: "审题警惕：前半句对、后半句乱加多余权限的选项一定是错的！",
      vocab: [{ en: "single file", es: "en fila india / de a uno", zh: "排成单列" }]
    },
    {
      id: "REF-003", chapter: 3, source: "ref59", errorCategory: "rule", signId: "M-yellow-broken",
      q: {
        en: "What does a yellow broken line painted on the kerb forbid?",
        es: "¿Qué prohíbe una marca longitudinal amarilla discontinua en el bordillo?",
        zh: "路缘上的黄色虚线禁止什么行为？"
      },
      options: [
        { en: "Both stopping and parking.", es: "Tanto parar como estacionar.", zh: "禁止临停和长停。" },
        { en: "To stop only.", es: "Solo parar.", zh: "仅禁止临停。" },
        { en: "To park (stopping is permitted).", es: "Estacionar (pero se permite parar).", zh: "禁止长停（允许临停）。" }
      ],
      answer: 2,
      explanation: "黄色虚线 = 仅禁止长停（Estacionar），允许短暂停靠（Parar，<2分钟且人不离车）；黄色实线 = 临停和长停全部禁止。",
      keyRule: "黄虚线禁长停不禁临停；黄实线双禁。",
      vocab: [{ en: "yellow broken line", es: "línea amarilla discontinua", zh: "黄色虚线" }]
    },
    {
      id: "REF-004", chapter: 3, source: "ref59", errorCategory: "english", signId: "P-1c",
      q: {
        en: "What does this warning sign mean?",
        es: "¿Qué indica esta señal de peligro?",
        zh: "这个警告标志表示什么含义？"
      },
      options: [
        { en: "Junction with priority over vehicles merging from the right.", es: "Intersección con prioridad sobre incorporación por la derecha.", zh: "前方右侧汇入路口，你享有优先权。" },
        { en: "Crossroads with right of way to the right.", es: "Intersección con prioridad a la derecha.", zh: "十字路口，优先权归属右方来车。" },
        { en: "Junction where you must give way.", es: "Intersección donde debe ceder el paso.", zh: "你必须让行的路口。" }
      ],
      answer: 0,
      trapHint: "right of way to the right",
      explanation: "英文高频陷阱！「right of way TO the right」里的 to 是「归属于」，意思是右边车优先（你要让它）；而标志中主箭粗、右支路细，表示你有优先权（priority OVER vehicles merging from the right）！",
      keyRule: "priority OVER right = 你优先；right of way TO the right = 右车优先（两者相反！）。",
      vocab: [{ en: "priority over", es: "prioridad sobre", zh: "优先于（你有优先权）" }, { en: "merging from the right", es: "incorporación por la derecha", zh: "从右侧汇入" }]
    },
    {
      id: "REF-005", chapter: 6, source: "ref59", errorCategory: "english",
      q: {
        en: "To make a left turn at a standard two-way intersection, where should you leave (exit) the centre of the intersection?",
        es: "Para girar a la izquierda en una intersección, ¿dónde debe dejar el centro de la intersección?",
        zh: "在路口向左转弯时，应将路口中心留在你的哪一侧？"
      },
      options: [
        { en: "On the left.", es: "A su izquierda.", zh: "在左侧（把中心留在自己左手边，即拐大弯）。" },
        { en: "On the right or on the left, it is unimportant.", es: "A la derecha o a la izquierda, es indiferente.", zh: "左或右都无所谓。" },
        { en: "On the right.", es: "A su derecha.", zh: "在右侧。" }
      ],
      answer: 0,
      trapHint: "On the left",
      explanation: "西班牙交规 Art.75.1.c 原文：dejará el centro de la intersección a su izquierda。你从路口中心右侧绕过去拐大弯，转弯时路口中心自然在你的「左手边（on the left）」！与中国拐大弯完全一致，只是视角描述不同。",
      keyRule: "左转拐大弯 → 绕过中心右侧 → 路口中心始终留在你的「左侧（on the left）」。",
      vocab: [{ en: "leave the centre on the left", es: "dejar el centro a la izquierda", zh: "把路口中心留在左侧" }]
    },
    {
      id: "REF-006", chapter: 6, source: "ref59", errorCategory: "rule", signId: "S-19",
      q: {
        en: "Can you stop in a stopping and parking area reserved exclusively for urban public transport?",
        es: "¿Puede parar en una zona señalizada para uso exclusivo del transporte público urbano?",
        zh: "你可以在专门留给城市公共交通停靠和停车的区域里临时停车吗？"
      },
      options: [
        { en: "Yes.", es: "Sí.", zh: "可以。" },
        { en: "No.", es: "No.", zh: "不可以。" },
        { en: "You can stop, but you cannot park.", es: "Puede parar, pero no estacionar.", zh: "可以临停，但不能长停。" }
      ],
      answer: 1,
      trapHint: "exclusively",
      explanation: "看到 exclusively（专属/排他）= 其他车辆任何停留都不允许！注：黄色锯齿标线本身仅禁泊车，但公交车站依 Art. 94 通用规则同时禁止临停与泊车，切勿套用黄虚线规则。",
      keyRule: "公交专用停靠区：临停 ❌、长停 ❌。",
      vocab: [{ en: "exclusively", es: "exclusivamente", zh: "专门地 / 排他地" }]
    },
    {
      id: "REF-007", chapter: 3, source: "ref59", errorCategory: "sign", signId: "P-33",
      q: {
        en: "This warning sign indicates danger due to...",
        es: "Esta señal indica peligro por...",
        zh: "这个警告标志表示前方存在什么危险？"
      },
      options: [
        { en: "A slippery surface due to snow.", es: "Pavimento deslizante por nieve.", zh: "积雪导致的路面湿滑。" },
        { en: "The proximity of a section of the road with reduced visibility due to fog, rain or snow.", es: "La proximidad de un tramo en el que frecuentemente la circulación se ve dificultada por una pérdida notable de visibilidad debida a niebla, lluvia o nieve.", zh: "即将进入因雾、雨或雪导致能见度明显降低的路段。" },
        { en: "Frequent landslides and the presence of obstacles in the road.", es: "Frecuentes desprendimientos y presencia de obstáculos en la calzada.", zh: "频繁山体滑坡及路面有落石障碍物。" }
      ],
      answer: 1,
      explanation: "标志 P-33（2025 新目录 RD 465/2025 已由旧版「细碎小点」更新为「半车+水平平行雾线」，过渡期两版并存）代表雾/雨/雪造成的「能见度降低（reduced visibility）」；落石标志 P-26 画的是山坡上滚落的大石块！",
      keyRule: "车 + 水平雾线（旧版细碎小点）= 能见度低 P-33；山坡 + 大石块 = 落石滑坡 P-26。",
      vocab: [{ en: "reduced visibility", es: "visibilidad reducida", zh: "能见度降低" }, { en: "landslides", es: "desprendimientos", zh: "山体滑坡" }]
    },
    {
      id: "REF-008", chapter: 15, source: "ref59", errorCategory: "order",
      q: {
        en: "If in a first alcohol breath test the driver exceeds the maximum permitted level, what must the police officers do next?",
        es: "Si en la primera prueba de alcoholemia el conductor supera la tasa máxima permitida, los agentes...",
        zh: "如果在首次呼气酒精测试中驾驶员超标，交警接下来必须做什么？"
      },
      options: [
        { en: "Conduct a second test after 10 minutes, as a minimum.", es: "Realizarán una segunda prueba tras un tiempo mínimo de 10 minutos.", zh: "等待至少 10 分钟后进行第二次呼气检测。" },
        { en: "Immediately seal the vehicle and take the driver before judicial authorities.", es: "Inmovilizarán inmediatamente el vehículo y llevarán al conductor ante el juez.", zh: "立即查封车辆并将司机移交司法机关。" },
        { en: "Take the driver directly to a hospital for a mandatory blood test.", es: "Llevarán al conductor a un centro médico para un análisis de sangre.", zh: "直接带去医院强制抽血。" }
      ],
      answer: 0,
      trapHint: "10 minutes, as a minimum",
      explanation: "切勿跳过中间法定程序！第一次吹气超标后，交警必须等待至少 10 分钟再做第二次呼气测试以排除口腔残留误差，第二次结果才具法律效力。",
      keyRule: "酒测程序顺序：首测超标 → 至少等 10 分钟 → 第二次复测 → 确认超标后才处罚。",
      vocab: [{ en: "as a minimum", es: "como mínimo", zh: "至少" }]
    },
    {
      id: "REF-009", chapter: 6, source: "ref59", errorCategory: "sign", signId: "R-305",
      q: {
        en: "Approaching a curve where a 'no overtaking' sign (R-305) is posted on the right, can a U-turn be made before the curve?",
        es: "Antes de llegar a una curva donde existe una señal de prohibido adelantar (R-305), ¿se puede realizar un cambio de sentido?",
        zh: "在弯道前看到路边有「禁止超车」标志（R-305），可以在弯道前掉头（U-turn）吗？"
      },
      options: [
        { en: "Yes, if there is sufficient visibility.", es: "Sí, si hay visibilidad suficiente.", zh: "可以，只要能见度足够。" },
        { en: "No, because it is always a curve without visibility.", es: "No, porque es una curva sin visibilidad.", zh: "不可以，因为弯道一定没视线。" },
        { en: "No, as there is a sign prohibiting overtaking.", es: "No, porque existe una señal que prohíbe el adelantamiento.", zh: "不可以，因为存在禁止超车标志。" }
      ],
      answer: 2,
      explanation: "禁止超车标志生效的区域内，同时禁止掉头（U-turn）！因为掉头同样需横穿对向车道。有明确标志时，优先以客观标志作为理由，而非主观猜测能见度。",
      keyRule: "禁止超车区 = 同时禁止掉头！有标志优先选标志理由。",
      vocab: [{ en: "U-turn", es: "cambio de sentido", zh: "掉头" }]
    },
    {
      id: "REF-010", chapter: 2, source: "ref59", errorCategory: "rule",
      q: {
        en: "Does compulsory civil liability insurance cover loss suffered by a driver who did NOT cause the accident?",
        es: "¿Cubre el seguro obligatorio los daños sufridos por el conductor que NO causó el accidente?",
        zh: "西班牙强制第三者责任险是否赔偿事故中「无责方司机」的损失？"
      },
      options: [
        { en: "Yes, both personal and material loss.", es: "Sí, tanto los daños personales como los materiales.", zh: "是的，人身伤害和财产损失都赔。" },
        { en: "No, neither personal nor material loss.", es: "No, ni daños personales ni materiales.", zh: "不赔，人身和财产都不赔。" },
        { en: "Yes, personal loss but not material loss.", es: "Sí, los daños personales pero no los materiales.", zh: "只赔人身损失，不赔车损等财产损失。" }
      ],
      answer: 0,
      trapHint: "did NOT cause",
      explanation: "强制险保护的是所有无辜第三方受害者（包括无责方司机及乘客）的人身+财产损失！它唯独不保「肇事司机本人」的人身和车损。",
      keyRule: "强制险 = 保你撞伤的无辜别人（人身+财产全赔），不保肇事者自己。",
      vocab: [{ en: "compulsory insurance", es: "seguro obligatorio", zh: "强制险" }, { en: "material loss", es: "daños materiales", zh: "财产/车损" }]
    },
    {
      id: "REF-011", chapter: 15, source: "ref59", errorCategory: "trap",
      q: {
        en: "In what circumstances must a driver submit to a breathalyzer test?",
        es: "¿En qué circunstancias está obligado un conductor a someterse a las pruebas de alcoholemia?",
        zh: "在什么情况下驾驶员必须接受酒精呼气测试？"
      },
      options: [
        { en: "When required by officers in preventive checks (as well as violations, symptoms, or accidents).", es: "Cuando sean requeridos por los agentes en controles preventivos.", zh: "在交警预防性安检中被要求时（以及违规、酒态或事故时）。" },
        { en: "Only road users involved in traffic accidents.", es: "Únicamente los usuarios implicados en accidentes de tráfico.", zh: "仅限于卷入交通事故的道路使用者。" },
        { en: "Only drivers who show obvious signs of alcohol influence.", es: "Únicamente los conductores que presenten síntomas evidentes.", zh: "仅限于表现出明显醉态的司机。" }
      ],
      answer: 0,
      trapHint: "Only",
      explanation: "警惕「Only」陷阱！交警有权在 4 种情况下要求测试：① 预防性随机安检 ② 交通违规 ③ 明显醉态 ④ 卷入事故。B 和 C 都用 Only 把其他合法场景排除了。",
      keyRule: "酒测 4 大合法情形：预防安检、违规、醉态、事故。见 Only 必警惕！",
      vocab: [{ en: "preventive checks", es: "controles preventivos", zh: "预防性安检" }]
    },
    {
      id: "REF-012", chapter: 3, source: "ref59", errorCategory: "sign", signId: "R-407b",
      q: {
        en: "If you find this blue circular sign with a moped icon at the entrance of a road, you should know that...",
        es: "Si encuentra esta señal circular azul con un ciclomotor a la entrada de una vía, debe saber que...",
        zh: "如果你在道路入口看到这个蓝色圆形轻便摩托车标志，说明什么？"
      },
      options: [
        { en: "The road is prohibited for all users that are not riding mopeds.", es: "La vía está prohibida para todos los usuarios que no conduzcan ciclomotores.", zh: "该道路禁止除轻便摩托车以外的所有用户通行（轻便摩托专用）。" },
        { en: "It is prohibited to ride mopeds here.", es: "Está prohibido circular con ciclomotores.", zh: "此处禁止骑行轻便摩托车。" },
        { en: "It is a road reserved for both bicycles and mopeds.", es: "Es una vía reservada para bicicletas y ciclomotores.", zh: "这是自行车和轻便摩托车共用道。" }
      ],
      answer: 0,
      explanation: "颜色铁律：蓝色圆形 = 专用/强制！红色圆形才是禁止！标志 R-407b 画的是轻便摩托车，意味着仅限轻便摩托车通行，其他所有车辆一律禁止。",
      keyRule: "红圈 = 禁止；蓝圈 = 专用/强制（图里画谁就归谁专用）。",
      vocab: [{ en: "moped", es: "ciclomotor", zh: "轻便摩托车" }]
    },
    {
      id: "REF-013", chapter: 6, source: "ref59", errorCategory: "rule",
      q: {
        en: "When making a U-turn on a road where it is allowed, two cars complete it cleanly without reversing: Car 1 makes a wide arc and Car 2 makes a tight arc. Which performed it properly?",
        es: "Al realizar un cambio de sentido permitido sin dar marcha atrás, el vehículo 1 describe un arco amplio y el 2 uno cerrado. ¿Cuál lo hace correctamente?",
        zh: "在允许掉头的路段，1号车走宽弧、2号车走窄弧，且均一次完成未倒车、未阻碍交通。哪辆车操作正确？"
      },
      options: [
        { en: "Both.", es: "Ambos.", zh: "两辆车都正确。" },
        { en: "Only vehicle 2.", es: "Solo el vehículo 2.", zh: "仅2号车。" },
        { en: "Only vehicle 1.", es: "Solo el vehículo 1.", zh: "仅1号车。" }
      ],
      answer: 0,
      explanation: "不要把「左转必须拐大弯」套用到掉头上！掉头（U-turn）法规只要求选择合适安全地点、一次完成不倒车、尽量不阻碍交通，对宽弧还是窄弧没有强制限制。",
      keyRule: "左转必须绕中心（大弯），掉头宽弧窄弧皆合法！",
      vocab: [{ en: "manoeuvre", es: "maniobra", zh: "驾驶操作" }]
    },
    {
      id: "REF-014", chapter: 15, source: "ref59", errorCategory: "rule",
      q: {
        en: "Are drivers of personal transporters (VMP, e.g., electric scooters) required to take a test to detect alcohol?",
        es: "¿Están obligados los conductores de vehículos de movilidad personal (VMP) a someterse a las pruebas de alcoholemia?",
        zh: "个人移动载具（VMP，如电动滑板车）的骑行者是否必须接受酒精检测？"
      },
      options: [
        { en: "Only if they are of legal age.", es: "Solo si son mayores de edad.", zh: "仅在成年时才需要。" },
        { en: "No, since these vehicles do not have a motor.", es: "No, ya que estos vehículos no tienen motor.", zh: "不需要，因为没有电机。" },
        { en: "Yes.", es: "Sí.", zh: "是的，必须接受检测。" }
      ],
      answer: 2,
      explanation: "所有上路车辆的驾驶者（含汽车、摩托、自行车、电动滑板车 VMP）都有接受酒测和毒测的法定义务，无一例外！且未成年人限值为 0.0。",
      keyRule: "酒测义务覆盖所有上路驾驶者（含自行车与电动滑板车）。",
      vocab: [{ en: "personal transporter (VMP)", es: "vehículo de movilidad personal", zh: "电动滑板车等个人载具" }]
    },
    {
      id: "REF-015", chapter: 6, source: "ref59", errorCategory: "rule",
      q: {
        en: "You need to make a brief stop in a narrow urban street. Can you occupy part of the pavement (sidewalk) with your vehicle?",
        es: "Necesita realizar una parada en una calle estrecha. ¿Puede ocupar parte de la acera con su vehículo?",
        zh: "你需要在狭窄街道临时停车，可以让车轮压占一部分人行道吗？"
      },
      options: [
        { en: "No.", es: "No.", zh: "不可以。" },
        { en: "Yes, but only when there is no sign prohibiting so.", es: "Sí, pero solo cuando no haya señal que lo prohíba.", zh: "可以，只要没有禁止标志。" },
        { en: "Yes, as long as pedestrians can pass.", es: "Sí, siempre que puedan pasar los peatones.", zh: "可以，只要行人能过。" }
      ],
      answer: 0,
      explanation: "人行道（Pavement / Acera）是法律默认禁止车辆占用的行人专属区域，不需要立牌也绝对禁止压占，无论街道多窄。",
      keyRule: "人行道默认绝对禁停（临停长停均禁），无须标志提醒。",
      vocab: [{ en: "pavement / sidewalk", es: "acera", zh: "人行道" }]
    },
    {
      id: "REF-016", chapter: 5, source: "ref59", errorCategory: "trap",
      q: {
        en: "What is the maximum speed limit for cars on motorways in built-up areas where there are no specific signs?",
        es: "¿Cuál es la velocidad máxima genérica para turismos en autopistas y autovías dentro de poblado sin señalización específica?",
        zh: "在没有限速标志的情况下，小汽车在「城区内」的高速公路上最高限速是多少？"
      },
      options: [
        { en: "120 km/h.", es: "120 km/h.", zh: "120 km/h。" },
        { en: "80 km/h.", es: "80 km/h.", zh: "80 km/h。" },
        { en: "100 km/h.", es: "100 km/h.", zh: "100 km/h。" }
      ],
      answer: 1,
      trapHint: "in built-up areas",
      explanation: "审题陷阱！看到 motorway 别直接秒选 120，一定看清后面有没有「in built-up areas（城区内）」。高速进城默认限速降为 80 km/h！",
      keyRule: "城外高速 120，城区内高速（in built-up areas）一律 80！",
      vocab: [{ en: "built-up area", es: "poblado", zh: "城区 / 建成区" }]
    },
    {
      id: "REF-017", chapter: 2, source: "ref59", errorCategory: "number",
      q: {
        en: "A vehicle buyer must request a registration certificate renewal (change of ownership) within...",
        es: "El comprador de un vehículo debe solicitar la renovación del permiso de circulación en un plazo máximo de...",
        zh: "买车后，买家必须在多少天内申请换发新的车辆登记证（办理过户）？"
      },
      options: [
        { en: "Fifteen days of purchase.", es: "Quince días desde la compra.", zh: "购买后 15 天内。" },
        { en: "Ten days of purchase.", es: "Diez días desde la compra.", zh: "购买后 10 天内。" },
        { en: "Thirty days of purchase.", es: "Treinta días desde la compra.", zh: "购买后 30 天内。" }
      ],
      answer: 2,
      explanation: "西班牙交规数字记忆：买车后买家需在 30 天内向 DGT 申请换发车辆登记证（Permiso de circulación）；卖家则需在 10 天内报备出售通知。",
      keyRule: "买家过户办证 = 30 天；卖家报备出售 = 10 天。",
      vocab: [{ en: "registration certificate", es: "permiso de circulación", zh: "车辆登记证/行驶证" }]
    },
    {
      id: "REF-018", chapter: 6, source: "ref59", errorCategory: "rule",
      q: {
        en: "When joining traffic in reverse, can you invade a railway crossing (or any road intersection)?",
        es: "Al incorporarse a la circulación marcha atrás, ¿puede invadir un paso a nivel o cruce de vías?",
        zh: "在倒车汇入车流（辅助操作）时，可以倒进铁路道口或其他路口吗？"
      },
      options: [
        { en: "Yes, as long as you do not go more than 15 metres.", es: "Sí, siempre que no recorra más de 15 metros.", zh: "可以，只要不超过 15 米。" },
        { en: "Yes, when following another person's instructions.", es: "Sí, siguiendo las indicaciones de otra persona.", zh: "可以，只要有人在车外指挥。" },
        { en: "No.", es: "No.", zh: "不可以。" }
      ],
      answer: 2,
      explanation: "Art.80 RGCir：作为停车或汇入交通的辅助倒车，必须同时满足两个条件：① ≤15 米 ② 绝不能侵占任何路口（cruce de vías，包含铁路道口）！只有死胡同无路可走时才允许侵占路口。",
      keyRule: "辅助倒车：≤15 米 且 严禁侵占路口；高速绝对禁止倒车。",
      vocab: [{ en: "invade a crossing", es: "invadir un cruce de vías", zh: "侵占路口" }]
    },
    {
      id: "REF-019", chapter: 5, source: "ref59", errorCategory: "number",
      q: {
        en: "With a motorcycle of up to 125 cc, what is the maximum speed at which you can drive on a motorway?",
        es: "Con una motocicleta de hasta 125 cc, ¿cuál es la velocidad máxima permitida en autopista?",
        zh: "驾驶 125cc 摩托车在高速公路上行驶，最高限速是多少？"
      },
      options: [
        { en: "120 km/h.", es: "120 km/h.", zh: "120 km/h。" },
        { en: "90 km/h.", es: "90 km/h.", zh: "90 km/h。" },
        { en: "80 km/h.", es: "80 km/h.", zh: "80 km/h。" }
      ],
      answer: 0,
      explanation: "摩托车在西班牙不按排量区分限速！只要是摩托车（>50cc，含 125cc），高速限速与私家车完全相同，都是 120 km/h（普通公路 90 km/h）。只有 ≤50cc 的轻便摩托车（moped）不能上高速且限速 45。",
      keyRule: "摩托车不分排量，高速限速同私家车 = 120 km/h！",
      vocab: [{ en: "motorcycle", es: "motocicleta", zh: "摩托车" }]
    },
    {
      id: "REF-020", chapter: 5, source: "ref59", errorCategory: "number",
      q: {
        en: "What is the maximum speed for a truck hauling a light trailer to overtake on a motorway?",
        es: "¿Cuál es la velocidad máxima para adelantar en autopista con un camión que arrastra un remolque ligero?",
        zh: "一辆牵引轻型拖车的卡车在高速公路上超车时，最高限速是多少？"
      },
      options: [
        { en: "120 km/h.", es: "120 km/h.", zh: "120 km/h。" },
        { en: "90 km/h.", es: "90 km/h.", zh: "90 km/h。" },
        { en: "100 km/h.", es: "100 km/h.", zh: "100 km/h。" }
      ],
      answer: 1,
      trapHint: "to overtake",
      explanation: "卡车及拖挂轻型拖车在高速公路上的最高限速就是 90 km/h，且任何车辆在高速超车时都绝对不能超过自身法定最高限速！",
      keyRule: "高速卡车/轻挂车最高 90 km/h，超车也不能超速！",
      vocab: [{ en: "light trailer", es: "remolque ligero", zh: "轻型拖车（≤750kg）" }]
    },
    {
      id: "REF-021", chapter: 3, source: "ref59", errorCategory: "sign", signId: "S-19",
      q: {
        en: "What does this blue square sign (S-19) with a bus inside a white inset square mean?",
        es: "¿Qué indica esta señal cuadrada azul con un autobús en un recuadro blanco interior (S-19)?",
        zh: "这个蓝色方形内嵌白框黑色公交车图标的标志（S-19）表示什么？"
      },
      options: [
        { en: "Bus-only lane.", es: "Carril reservado para autobuses.", zh: "公交专用车道。" },
        { en: "Bus stop.", es: "Parada de autobuses.", zh: "公交车站。" },
        { en: "Bus station / terminal only for coaches.", es: "Estación de autobuses interurbanos.", zh: "长途客运总站。" }
      ],
      answer: 1,
      explanation: "教材 PDF p.75 专门提醒「No confundir con carril bus」！S-19 为蓝方内嵌白框黑公交车 = 「公交车站（Bus stop）」；S-51a（原 S-51）多车道虚线箭头 + 公交图标/BUS 字样才是公交专用道。",
      keyRule: "蓝方白框黑公交（S-19）= 公交站；多车道 BUS（S-51a，原 S-51）= 公交专用道。",
      vocab: [{ en: "bus stop", es: "parada de autobús", zh: "公交站" }, { en: "bus lane", es: "carril bus", zh: "公交专用道" }]
    },
    {
      id: "REF-022", chapter: 15, source: "ref59", errorCategory: "trap",
      q: {
        en: "What is the maximum permitted blood alcohol concentration for a driver who has held their first licence for a year and a half (1.5 years)?",
        es: "¿Cuál es la tasa máxima de alcohol en sangre permitida para un conductor que obtuvo su primer permiso hace año y medio?",
        zh: "一名持有首本驾照一年半（1.5 年）的司机，血液酒精浓度（BAC）最高限值是多少？"
      },
      options: [
        { en: "0.5 grams per litre.", es: "0,5 gramos por litro.", zh: "0.5 g/l。" },
        { en: "0.3 grams per litre.", es: "0,3 gramos por litro.", zh: "0.3 g/l。" },
        { en: "0.15 grams per litre.", es: "0,15 gramos por litro.", zh: "0.15 g/l（注意单位！）。" }
      ],
      answer: 1,
      trapHint: "a year and a half",
      explanation: "双重考点：① 1.5 年 < 2 年 = 仍属新手（novel driver）！② 注意问的是「血液（blood）」还是「呼气（air）」：新手血液上限 0.3 g/l，呼气上限 0.15 mg/l（选项 C 是呼气数值，单位搞错了）！",
      keyRule: "驾龄 <2 年 = 新手：血液 0.3 g/l，呼气 0.15 mg/l。血液数值永远是呼气的 2 倍！",
      vocab: [{ en: "blood alcohol concentration", es: "tasa de alcohol en sangre", zh: "血液酒精浓度" }]
    },
    {
      id: "REF-023", chapter: 12, source: "ref59", errorCategory: "number",
      q: {
        en: "What liquid must be added to a conventional car battery when the electrolyte level is low?",
        es: "¿Qué líquido debe añadirse a una batería con mantenimiento cuando baja su nivel?",
        zh: "当汽车蓄电池液位不足时，应添加什么液体？"
      },
      options: [
        { en: "Water mixed with anti-freeze.", es: "Agua con anticongelante.", zh: "水和防冻液混合物。" },
        { en: "Distilled water.", es: "Agua destilada.", zh: "蒸馏水。" },
        { en: "Tap water and sulphuric acid.", es: "Agua del grifo con ácido.", zh: "自来水加硫酸。" }
      ],
      answer: 1,
      explanation: "蓄电池只能补加纯净的「蒸馏水（distilled water）」；水和防冻液（anti-freeze）是加在散热器冷却系统里的，千万别混！",
      keyRule: "蓄电池加蒸馏水（distilled water）；水箱加冷却防冻液（anti-freeze）。",
      vocab: [{ en: "distilled water", es: "agua destilada", zh: "蒸馏水" }, { en: "anti-freeze", es: "anticongelante", zh: "防冻液" }]
    },
    {
      id: "REF-024", chapter: 4, source: "ref59", errorCategory: "rule",
      q: {
        en: "On a roadway with an additional lane (carril adicional) set up by cones in daylight, which vehicles must keep their dipped headlights on?",
        es: "En una calzada con un carril adicional circunstancial de día, ¿qué vehículos deben llevar encendida la luz de cruce?",
        zh: "在白天设有锥桶分隔的「附加车道」路段，哪些车辆必须开启近光灯？"
      },
      options: [
        { en: "All vehicles using the roadway, day and night.", es: "Todos los vehículos que circulen por la calzada, tanto de día como de noche.", zh: "该车行道上的所有车辆，无论白天黑夜。" },
        { en: "Only vehicles travelling in the central additional lane.", es: "Solo los vehículos que circulen por el carril central.", zh: "仅限走在中间附加车道的车。" },
        { en: "Only vehicles travelling at night.", es: "Solo los vehículos que circulen de noche.", zh: "仅限夜间行驶的车辆。" }
      ],
      answer: 0,
      explanation: "只要道路开启了附加车道（additional lane）、反方向车道或可逆车道，该车行道上「所有车辆」白天黑夜都必须至少开启近光灯，且限速 60–80 km/h！",
      keyRule: "三大特殊车道（附加/反方向/可逆）：全车行道所有车白天也要开近光！",
      vocab: [{ en: "additional lane", es: "carril adicional", zh: "附加车道" }, { en: "dipped headlights", es: "luces de cruce", zh: "近光灯" }]
    },
    {
      id: "REF-025", chapter: 3, source: "ref59", errorCategory: "trap", signId: "TR-301",
      q: {
        en: "What does a yellow circular speed limit sign (60) in a roadworks zone indicate?",
        es: "¿Qué indica esta señal circular amarilla de velocidad máxima (60) en una zona de obras?",
        zh: "施工路段竖立的黄底圆形限速 60 标志表示什么？"
      },
      options: [
        { en: "The maximum speed at which all vehicles must not exceed during the stretch of roadworks.", es: "La velocidad máxima permitida para todos los vehículos durante el tramo en obras.", zh: "所有车辆经过该施工区间时的临时最高限速。" },
        { en: "The permanent maximum speed of this road.", es: "La velocidad máxima permanente de la vía.", zh: "这条公路的永久最高限速。" },
        { en: "The maximum speed exclusively for roadworking vehicles.", es: "La velocidad máxima solo para los vehículos de obras.", zh: "仅供施工工程车辆遵守的最高限速。" }
      ],
      answer: 0,
      trapHint: "roadworking vehicles",
      explanation: "黄底表示临时施工性质，约束的是「所有经过该施工区间的社会车辆」，绝不是只约束施工车！",
      keyRule: "施工区黄底限速牌 = 针对所有通行车辆的临时限速。",
      vocab: [{ en: "stretch of roadworks", es: "tramo de obras", zh: "施工路段区间" }]
    },
    {
      id: "REF-026", chapter: 15, source: "ref59", errorCategory: "rule",
      q: {
        en: "What is the maximum level of alcohol in exhaled air permitted for an adult cyclist?",
        es: "¿Cuál es la tasa máxima de alcohol en aire espirado permitida para un ciclista adulto?",
        zh: "成年自行车骑手允许的最高呼气酒精浓度是多少？"
      },
      options: [
        { en: "0.25 milligrams per litre of exhaled air.", es: "0,25 miligramos por litro de aire espirado.", zh: "0.25 mg/l（呼气）。" },
        { en: "There is no maximum alcohol level for cyclists.", es: "No existe límite máximo de alcohol para ciclistas.", zh: "自行车没有酒精限制。" },
        { en: "0.15 milligrams per litre of exhaled air.", es: "0,15 miligramos por litro de aire espirado.", zh: "0.15 mg/l（呼气）。" }
      ],
      answer: 0,
      explanation: "成年自行车骑手适用「普通驾驶员标准」：呼气 0.25 mg/l（血液 0.5 g/l），与普通汽车司机一样！骑车酒驾同样会被重罚（但不扣汽车驾照分）。",
      keyRule: "成年骑手酒驾标准 = 普通标准（呼气 0.25 mg/l / 血液 0.5 g/l）。",
      vocab: [{ en: "exhaled air", es: "aire espirado", zh: "呼出气体" }]
    },
    {
      id: "REF-027", chapter: 11, source: "ref59", errorCategory: "english",
      q: {
        en: "Does a passenger car driver have to wear a seatbelt if the trip is very short?",
        es: "¿Debe utilizar el cinturón de seguridad el conductor de un turismo en un trayecto muy corto?",
        zh: "私家车（passenger car）司机开很短的路程，也必须系安全带吗？"
      },
      options: [
        { en: "Yes, always (except reversing/parking or valid medical exemption).", es: "Sí, siempre.", zh: "是的，必须系。" },
        { en: "No, if driving on urban roads.", es: "No, si circula por vías urbanas.", zh: "不需要，在城区道路可以不系。" },
        { en: "No, if performing loading and unloading operations at a short distance.", es: "No, si realiza operaciones de carga y descarga a corta distancia.", zh: "不需要，短距离装卸货可以不系。" }
      ],
      answer: 0,
      trapHint: "passenger car",
      explanation: "英文词义大陷阱！passenger car = turismo = 普通私家车！无论私家车还是送货车，2026.10 新规（RD 518/2026）已全面取消城区装卸货送货员、出租车司机、驾校教练的安全带豁免，一律必须系安全带！",
      keyRule: "passenger car = 私家车！短途/城区必须系安全带。",
      vocab: [{ en: "passenger car", es: "turismo", zh: "私家车（不是出租/大巴！）" }]
    },
    {
      id: "REF-028", chapter: 6, source: "ref59", errorCategory: "rule",
      q: {
        en: "Is double parking (parking alongside another parked vehicle) prohibited?",
        es: "¿Está prohibido estacionar en doble fila?",
        zh: "双排停车（并排停在已停车辆旁边）是否被禁止？"
      },
      options: [
        { en: "Yes, always.", es: "Sí, siempre.", zh: "是的，绝对禁止。" },
        { en: "No, as long as the driver does not leave the vehicle.", es: "No, siempre que el conductor no abandone el vehículo.", zh: "不禁止，只要司机不离车。" },
        { en: "No, only stopping next to another vehicle is prohibited.", es: "No, solo está prohibido parar junto a otro vehículo.", zh: "不禁止，只禁止临停。" }
      ],
      answer: 0,
      explanation: "双排长停（Double parking / Doble fila）是绝对禁止的！（注：在特殊条件下允许双排极短临停 <2 分钟且司机不离车且不阻碍交通，但题目问的是 double PARKING = 长停，绝对禁止！）",
      keyRule: "Double parking（双排长停）= 绝对禁止！",
      vocab: [{ en: "double parking", es: "estacionar en doble fila", zh: "双排停车" }]
    },
    {
      id: "REF-029", chapter: 10, source: "ref59", errorCategory: "rule",
      q: {
        en: "What is the primary function of the anti-lock braking system (ABS)?",
        es: "El sistema antibloqueo de frenos (ABS)...",
        zh: "ABS 防抱死制动系统的核心作用是什么？"
      },
      options: [
        { en: "It always reduces the braking distance on every surface.", es: "Reduce siempre la distancia de frenado en cualquier superficie.", zh: "在任何路面都能缩短刹车距离。" },
        { en: "It automatically steers the vehicle back into its lane.", es: "Mantiene automáticamente la trayectoria del vehículo.", zh: "自动修正方向保持车辆轨迹。" },
        { en: "It prevents wheels from locking and allows the driver to keep steering control.", es: "Evita el bloqueo de las ruedas y permite al conductor mantener el control de la dirección.", zh: "防止车轮抱死，让驾驶员在急刹时仍能控制方向盘转向。" }
      ],
      answer: 2,
      trapHint: "always reduces",
      explanation: "ABS 防止急刹抱死，最大价值是让你「一边踩死刹车一边还能打方向避障」！在松软雪地或碎石路上 ABS 反而可能略微延长刹车距离，所以 A 的「always」错！",
      keyRule: "ABS 核心 = 保持转向控制（steering control），绝不选「总是缩短刹车距离」。",
      vocab: [{ en: "steering control", es: "control de la dirección", zh: "转向控制" }]
    },
    {
      id: "REF-030", chapter: 15, source: "ref59", errorCategory: "rule",
      q: {
        en: "Is driving under the influence of alcohol or drugs considered a crime in the Spanish Penal Code?",
        es: "¿Se considera delito en el Código Penal conducir bajo la influencia del alcohol o las drogas?",
        zh: "在西班牙，酒驾或毒驾是否构成《刑法》中的刑事犯罪？"
      },
      options: [
        { en: "Yes, both are crimes in the Penal Code.", es: "Sí, ambos son delitos en el Código Penal.", zh: "是的，酒驾和毒驾都构成刑事犯罪。" },
        { en: "No, the penalties are exclusively financial fines.", es: "No, las sanciones son exclusivamente económicas.", zh: "不是，仅涉及经济罚款。" },
        { en: "Driving under alcohol is not a crime, only drugs is.", es: "Conducir con alcohol no es delito, pero con drogas sí.", zh: "酒驾不是犯罪，只有毒驾是犯罪。" }
      ],
      answer: 0,
      explanation: "在西班牙《刑法（Código Penal）》中，严重酒驾（呼气 >0.60 mg/l 或受酒精明显影响）与毒驾同样属于危害道路安全罪（delito），面临监禁/社区服务与吊销驾照。",
      keyRule: "酒驾 + 毒驾 = 均属刑法犯罪（delito），不是单纯罚款。",
      vocab: [{ en: "penal code", es: "código penal", zh: "刑法" }]
    },
    {
      id: "REF-031", chapter: 4, source: "ref59", errorCategory: "rule",
      q: {
        en: "Can a car pulling a trailer use a lane opened for travel in the opposite direction to usual (sentido contrario al habitual)?",
        es: "¿Puede un turismo con remolque utilizar un carril habilitado en sentido contrario al habitual?",
        zh: "一辆拖着挂车的私家车，可以使用临时借用的「反方向车道」吗？"
      },
      options: [
        { en: "Yes, in all cases.", es: "Sí, en todos los casos.", zh: "任何情况下都可以。" },
        { en: "No, when it has been set up to improve traffic flow (only allowed when set up for roadworks).", es: "No, cuando se haya habilitado por razones de fluidez del tráfico.", zh: "如果是为了「疏导交通流量」开设的则不可以（施工开设的可以）。" },
        { en: "Yes, except in the event of roadworks.", es: "Sí, excepto en caso de obras.", zh: "可以，但施工情况除外。" }
      ],
      answer: 1,
      explanation: "超经典对比考点！反方向车道看开设原因：① 疏导堵车流量（traffic flow）→ 仅限摩托车 + 不带拖车的私家车（拖车禁入！）；② 道路施工（roadworks）→ 没别的路可走，所有车辆（含拖车）放行！",
      keyRule: "反方向车道：疏堵只放摩托+无拖小车（禁拖车）；施工全放行（准拖车）。",
      vocab: [{ en: "traffic flow", es: "fluidez del tráfico", zh: "交通流量/疏堵" }]
    },
    {
      id: "REF-032", chapter: 6, source: "ref59", errorCategory: "rule",
      q: {
        en: "On an interurban (out-of-town) road, a car parks completely off the roadway and outside the drivable part of the right shoulder. Is it parked correctly?",
        es: "En una vía interurbana, un turismo estaciona fuera de la calzada y de la parte transitable del arcén derecho. ¿Está correctamente estacionado?",
        zh: "在城外公路上，一辆车停在右侧白线以外且完全离开路肩可行车区域。这样停车合法吗？"
      },
      options: [
        { en: "Yes, only if parking lasts less than two minutes.", es: "Sí, siempre que no supere los dos minutos.", zh: "合法，但仅限 2 分钟以内。" },
        { en: "Yes, because it is outside the roadway and outside the drivable part of the shoulder.", es: "Sí, porque está fuera de la calzada y de la parte transitable del arcén.", zh: "合法，因为它完全停在了车行道和路肩可行车区域之外。" },
        { en: "No, because parking is never allowed on interurban roads.", es: "No, porque nunca se puede estacionar en vías interurbanas.", zh: "不合法，城外公路一律不能停车。" }
      ],
      answer: 1,
      explanation: "别把城外路肩（shoulder）错看成城区人行道（pavement）！城外普通公路允许在「右侧」停放，前提是完全离开车行道以及路肩的可行车部分（drivable area of the shoulder）。",
      keyRule: "城外停车：必须停在右侧、且完全脱离车行道与可通行路肩。",
      vocab: [{ en: "drivable area of the shoulder", es: "parte transitable del arcén", zh: "路肩可行车区域" }]
    },
    {
      id: "REF-033", chapter: 2, source: "ref59", errorCategory: "number",
      q: {
        en: "If you register a brand-new O2 category caravan (MMA 750–3,500 kg) today to be towed by a car, how often must it undergo ITV inspection during the first six years?",
        es: "Si matricula hoy una caravana remolcada de categoría O2 (MMA >750 kg hasta 3.500 kg), ¿con qué frecuencia pasa la ITV los primeros seis años?",
        zh: "如果你今天新登记一辆 O2 类拖挂房车（750–3500kg），前 6 年需要多久做一次 ITV 年检？"
      },
      options: [
        { en: "It is exempt during the first six years.", es: "Está exenta durante los primeros seis años.", zh: "前 6 年免检。" },
        { en: "Every three years.", es: "Cada tres años.", zh: "每 3 年一次。" },
        { en: "Every two years.", es: "Cada dos años.", zh: "每 2 年一次。" }
      ],
      answer: 0,
      explanation: "ITV 年检冷门高分题！拖挂式房车 O2（750–3500 kg）前 6 年免检（exempt），6 年后每 2 年检一次！对比：私家车/自行式房车是前 4 年免检；O1 轻型挂车（≤750 kg）终身无需独立 ITV。",
      keyRule: "ITV 首次免检年限：私家车 4 年、轻便摩托 3 年、货车 2 年、O2 拖挂房车 6 年。",
      vocab: [{ en: "exempt", es: "exento", zh: "免检 / 豁免" }]
    },
    {
      id: "REF-034", chapter: 5, source: "ref59", errorCategory: "rule",
      q: {
        en: "What is the generic maximum speed limit on an urban road with two or more general traffic lanes in each direction?",
        es: "¿Cuál es la velocidad máxima genérica en una vía urbana con dos o más carriles por sentido de circulación?",
        zh: "在城区内每方向有 2 条及以上普通车道的道路，最高限速是多少？"
      },
      options: [
        { en: "20 km/h.", es: "20 km/h.", zh: "20 km/h。" },
        { en: "30 km/h.", es: "30 km/h.", zh: "30 km/h。" },
        { en: "50 km/h.", es: "50 km/h.", zh: "50 km/h。" }
      ],
      answer: 2,
      explanation: "西班牙城区限速铁律（看车道数，公交专用道不计入）：人车共面平台 = 20；每方向 1 条车道 = 30；每方向 ≥2 条车道 = 50 km/h！",
      keyRule: "城区看车道数：共面 20，单车道 30，双车道及以上 50（公交道不算数）。",
      vocab: [{ en: "single lane", es: "un único carril", zh: "单车道" }]
    },
    {
      id: "REF-035", chapter: 12, source: "ref59", errorCategory: "rule",
      q: {
        en: "Among the mandatory equipment that a standard passenger car must carry, is a fire extinguisher required?",
        es: "Entre el equipamiento obligatorio que debe llevar un turismo, ¿se incluye un extintor de incendios?",
        zh: "在普通私家车必须随车携带的强制装备中，包含灭火器吗？"
      },
      options: [
        { en: "No.", es: "No.", zh: "不包含。" },
        { en: "Yes, if the engine exceeds five litres.", es: "Sí, si la cilindrada supera los cinco litros.", zh: "包含，若排量超 5 升。" },
        { en: "Yes, when driving outside built-up areas.", es: "Sí, al circular fuera de poblado.", zh: "包含，仅在城外道路行驶时。" }
      ],
      answer: 0,
      explanation: "灭火器仅强制要求货车、大巴、牵引挂车等车辆携带，普通私家车不强制！附 2026 更新：私家车强制随车装备为「联网 V-16 警示灯（已取代三角牌）+ 反光背心 + 备胎或补胎工具」。",
      keyRule: "私家车不强制带灭火器；2026 起必带联网 V-16 灯 + 反光马甲 + 备胎/补胎器。",
      vocab: [{ en: "fire extinguisher", es: "extintor", zh: "灭火器" }]
    },
    {
      id: "REF-036", chapter: 6, source: "ref59", errorCategory: "trap",
      q: {
        en: "Can you overtake in a curve without visibility if the lanes are clearly delimited and you do NOT invade the opposite direction?",
        es: "¿Se puede adelantar en una curva de visibilidad reducida si los carriles están claramente delimitados y no se invade el sentido contrario?",
        zh: "在无能见度的弯道中，如果车道分隔清晰且完全不侵入对向车道，可以超车吗？"
      },
      options: [
        { en: "Yes.", es: "Sí.", zh: "可以。" },
        { en: "No, because there is no visibility.", es: "No, al no haber visibilidad.", zh: "不可以，因为没有能见度。" },
        { en: "Only if no oncoming vehicles are heard.", es: "Solo si no se oyen vehículos en sentido contrario.", zh: "只有听不到对向车声时才行。" }
      ],
      answer: 0,
      trapHint: "do NOT invade the opposite direction",
      explanation: "别条件反射选 No！弯道禁超的根本原因是占用对向车道会迎面相撞。只要同时满足「车道标线清晰 + 不侵占对向车道 + 保持安全横向距离」，就触发法定例外，允许超车！",
      keyRule: "无视线弯道超车例外：车道分明 + 不越线占对向 = 允许超车！",
      vocab: [{ en: "clearly delimited", es: "claramente delimitados", zh: "清晰分隔的" }]
    },
    {
      id: "REF-037", chapter: 15, source: "ref59", errorCategory: "english",
      q: {
        en: "There is a greater risk of drowsiness (sleepiness) when driving on roads with...",
        es: "Existe mayor riesgo de sufrir somnolencia al circular por vías con...",
        zh: "在以下哪种道路行驶时，驾驶员更容易出现困倦（drowsiness）？"
      },
      options: [
        { en: "Many bends.", es: "Muchas curvas.", zh: "很多弯道。" },
        { en: "A monotonous route.", es: "Un trazado monótono.", zh: "单调平直的路线。" },
        { en: "Heavy traffic.", es: "Tráfico denso.", zh: "车流密集。" }
      ],
      answer: 1,
      explanation: "关键词 monotonous = 单调的（mono=单一）。长直路、风景一成不变会让大脑缺乏刺激进入自动巡航模式，最容易犯困！多弯道或堵车反而需要频繁操作而保持清醒。",
      keyRule: "monotonous（单调）→ 缺刺激 → 最易困倦（drowsiness）！",
      vocab: [{ en: "monotonous", es: "monótono", zh: "单调的" }, { en: "drowsiness", es: "somnolencia", zh: "困倦/嗜睡" }]
    },
    {
      id: "REF-038", chapter: 9, source: "ref59", errorCategory: "rule",
      q: {
        en: "Must dipped (short-range) headlights be switched on inside a tunnel that is sufficiently lit?",
        es: "¿Es obligatorio encender la luz de cruce en un túnel suficientemente iluminado?",
        zh: "在照明非常充足的隧道里行驶，也必须开启近光灯吗？"
      },
      options: [
        { en: "No, because the tunnel is well lit.", es: "No, porque el túnel está iluminado.", zh: "不需要，隧道里有灯。" },
        { en: "No, high-beam headlights must be used instead.", es: "No, debe llevarse la luz de largo alcance.", zh: "不需要，应开远光灯。" },
        { en: "Yes, this is compulsory.", es: "Sí, es obligatorio.", zh: "是的，法律强制要求。" }
      ],
      answer: 2,
      explanation: "无论隧道照明多明亮、无论白天黑夜，进入隧道必须强制开启近光灯（dipped headlights）——开灯不仅为看路，更为让前后车一眼看见你！",
      keyRule: "进隧道 = 强制开近光灯，不看照明条件，无例外！",
      vocab: [{ en: "sufficiently lit", es: "suficientemente iluminado", zh: "照明充足的" }]
    },
    {
      id: "REF-039", chapter: 4, source: "ref59", errorCategory: "trap",
      q: {
        en: "May vehicle occupants walk on a motorway?",
        es: "¿Pueden transitar a pie por una autopista los ocupantes de un vehículo?",
        zh: "车内乘员可以在高速公路上步行吗？"
      },
      options: [
        { en: "No, except in case of breakdown or accident, and without going onto the roadway.", es: "No, salvo en caso de avería o accidente y sin invadir la calzada.", zh: "不可以，但车辆抛锚/事故时例外，且绝不能走上行车道。" },
        { en: "No, without exception.", es: "No, sin excepción.", zh: "绝对不可以，毫无例外。" },
        { en: "Yes, freely along the hard shoulder.", es: "Sí, libremente por el arcén.", zh: "可以，沿路肩随便走。" }
      ],
      answer: 0,
      trapHint: "without exception",
      explanation: "警惕「without exception」绝对表述！高速公路原则禁行行人，但「车辆故障抛锚（breakdown）」是法定例外：乘员可穿反光背心下车撤离到护栏外，严禁踏入行车道。",
      keyRule: "高速禁步行，唯一例外是抛锚/事故撤离（禁上行车道）。",
      vocab: [{ en: "breakdown", es: "avería", zh: "故障/抛锚" }, { en: "without exception", es: "sin excepción", zh: "毫无例外（陷阱词）" }]
    },
    {
      id: "REF-040", chapter: 3, source: "ref59", errorCategory: "sign", signId: "P-11",
      q: {
        en: "What does this red St. Andrew's Cross (X) sign mean?",
        es: "¿Qué indica esta señal en forma de aspa roja (P-11)?",
        zh: "这个红白大交叉 X 形标志（P-11）表示什么？"
      },
      options: [
        { en: "Level crossing with barriers.", es: "Paso a nivel con barreras.", zh: "有栏杆的铁路道口。" },
        { en: "Route closed to all traffic.", es: "Vía cerrada al tráfico.", zh: "道路封闭禁止通行。" },
        { en: "Level crossing, no barriers.", es: "Paso a nivel sin barreras.", zh: "无栏杆的铁路道口。" }
      ],
      answer: 2,
      trapHint: "no barriers",
      explanation: "红白大叉 X（圣安德烈十字）= 无栏杆铁路道口（NO barriers）！有栏杆的标志 P-7 会直接画一排栅栏。",
      keyRule: "红大 X = 无栏杆铁路道口；画栅栏 = 有栏杆铁路道口。",
      vocab: [{ en: "level crossing", es: "paso a nivel", zh: "铁路道口" }, { en: "barriers", es: "barreras", zh: "栏杆" }]
    },
    {
      id: "REF-041", chapter: 15, source: "ref59", errorCategory: "rule",
      q: {
        en: "How does cannabis affect a driver?",
        es: "¿Cómo afecta el cannabis a la conducción?",
        zh: "吸食大麻（cannabis）会如何影响驾驶？"
      },
      options: [
        { en: "It increases sleepiness and slows reaction time.", es: "Aumenta la somnolencia y el tiempo de reacción.", zh: "增加困倦感，并延长（变慢）反应时间。" },
        { en: "It reduces reaction time.", es: "Disminuye el tiempo de reacción.", zh: "缩短反应时间（反应更快）。" },
        { en: "It reduces sleepiness and concentration.", es: "Reduce la somnolencia y la concentración.", zh: "减少困倦感并降低注意力。" }
      ],
      answer: 0,
      trapHint: "reduces reaction time",
      explanation: "看清增减方向！大麻属于抑制/致幻类，会「增加」困倦（increases sleepiness）、「增加」反应时间（反应变慢）、「降低」注意力。选项 B 说缩短反应时间=反应更快（错！），选项 C 说减少困倦（错！）。",
      keyRule: "大麻：困倦 ↑、反应时间 ↑（变慢）、注意力 ↓。",
      vocab: [{ en: "increases sleepiness", es: "aumenta la somnolencia", zh: "增加困倦" }]
    },
    {
      id: "REF-042", chapter: 3, source: "ref59", errorCategory: "sign", signId: "TS-2-lanes",
      q: {
        en: "What does this yellow roadworks sign showing two curved arrows shifting across the divider mean?",
        es: "¿Qué indica esta señal amarilla de obras con dos flechas curvadas hacia el otro lado?",
        zh: "这个黄底施工标志（两条弯曲线箭头偏向另一侧）表示什么？"
      },
      options: [
        { en: "The route widens from one to two lanes because of roadworks.", es: "La calzada pasa de uno a dos carriles por obras.", zh: "因施工由一车道变为两车道。" },
        { en: "One lane has been diverted onto the opposite carriageway.", es: "Un carril ha sido desviado a la calzada contraria.", zh: "一条车道被分流到对向车行道。" },
        { en: "Two lanes have been diverted onto the opposite carriageway because of roadworks.", es: "Dos carriles han sido desviados a la calzada contraria por obras.", zh: "因施工，两条车道被分流到对向车行道。" }
      ],
      answer: 2,
      explanation: "仔细数箭头数量！两条箭头同时跨越中线偏转向对面 = 两条车道（Two lanes）被分流改道至对向车行道。",
      keyRule: "施工改道牌数线条：1 条弯 = 1 车道改道，2 条弯 = 2 车道改道。",
      vocab: [{ en: "diverted", es: "desviado", zh: "分流/改道" }]
    },
    {
      id: "REF-043", chapter: 1, source: "ref59", errorCategory: "english",
      q: {
        en: "Which part of a public road is normally intended for motor car traffic?",
        es: "¿Qué parte de la vía está destinada normalmente a la circulación de automóviles?",
        zh: "公共道路的哪一部分通常用于机动车通行？"
      },
      options: [
        { en: "Both lanes and hard shoulders equally.", es: "Los carriles y los arcenes por igual.", zh: "车道和路肩同等通行。" },
        { en: "The median strip.", es: "La mediana.", zh: "中央隔离带。" },
        { en: "The roadway (carriageway).", es: "La calzada.", zh: "车行道。" }
      ],
      answer: 2,
      explanation: "纯英语术语辨析：roadway / carriageway（calzada）= 车行道（供机动车行驶）；median strip（mediana）= 中央隔离带；shoulder（arcén）= 路肩（非正常行车区）。",
      keyRule: "roadway = 车行道；median strip = 中央隔离带；shoulder = 路肩。",
      vocab: [{ en: "roadway", es: "calzada", zh: "车行道" }, { en: "median strip", es: "mediana", zh: "中央隔离带" }]
    },
    {
      id: "REF-044", chapter: 5, source: "ref59", errorCategory: "number",
      q: {
        en: "On a conventional road or automobile route (max 90 km/h), what is considered an abnormally slow and unjustified speed for a car?",
        es: "En una carretera convencional o vía para automóviles (máx. 90 km/h), ¿qué velocidad se considera anormalmente reducida para un turismo sin causa justificada?",
        zh: "在最高限速 90 km/h 的常规公路/汽车专用道上，私家车无正当理由低于多少时速属于「异常慢速」？"
      },
      options: [
        { en: "Less than 45 km/h.", es: "Inferior a 45 km/h.", zh: "低于 45 km/h。" },
        { en: "Less than 60 km/h.", es: "Inferior a 60 km/h.", zh: "低于 60 km/h。" },
        { en: "60 km/h or less.", es: "60 km/h o menos.", zh: "60 km/h 或以下。" }
      ],
      answer: 0,
      explanation: "精准区分两条最低限速线：① 高速公路（Autopista/Autovía）最低限速 = 60 km/h；② 普通公路/汽车专用道（Vía para automóviles，最高 90）最低限速 = 最高限速的一半 = 45 km/h！无正当理由低于最低限速即构成异常慢速（abnormally slow）。",
      keyRule: "最低限速：高速 60 km/h；其他道路 = 本车最高限速的一半（90 的一半 = 45）。",
      vocab: [{ en: "abnormally slow", es: "anormalmente reducida", zh: "异常慢速" }]
    },
    {
      id: "REF-045", chapter: 5, source: "ref59", errorCategory: "rule",
      q: {
        en: "What is the maximum speed limit on a dual carriageway (autovía) for motorcycles up to 125 cc?",
        es: "¿Cuál es la velocidad máxima en una autovía para motocicletas de hasta 125 cc?",
        zh: "125cc 摩托车在双向快速公路（dual carriageway / autovía）上的最高限速是多少？"
      },
      options: [
        { en: "90 km/h.", es: "90 km/h.", zh: "90 km/h。" },
        { en: "80 km/h.", es: "80 km/h.", zh: "80 km/h。" },
        { en: "120 km/h.", es: "120 km/h.", zh: "120 km/h。" }
      ],
      answer: 2,
      explanation: "dual carriageway（autovía）和 motorway（autopista）限速完全一致！私家车与所有排量摩托车均为最高 120 km/h、最低 60 km/h。90 是 conventional road（普通公路）的限速。",
      keyRule: "dual carriageway = autovía = 高速标准（120）；conventional road = 普通路（90）。",
      vocab: [{ en: "dual carriageway", es: "autovía", zh: "双向分隔快速公路" }]
    },
    {
      id: "REF-046", chapter: 9, source: "ref59", errorCategory: "english",
      q: {
        en: "Compared to standard halogen lamps, Xenon headlamps...",
        es: "En comparación con las lámparas halógenas, los faros de xenón...",
        zh: "与普通卤素灯相比，氙气大灯（Xenon lamps）有什么特点？"
      },
      options: [
        { en: "Provide worse road illumination, but reduce eye fatigue.", es: "Iluminan peor la vía, pero reducen la fatiga ocular.", zh: "照明更差，但减少眼疲劳。" },
        { en: "Increase eye fatigue for the driver.", es: "Aumentan la fatiga visual del conductor.", zh: "增加驾驶员眼疲劳。" },
        { en: "Improve road lighting and reduce eye fatigue for the driver.", es: "Mejoran la iluminación de la vía y reducen la fatiga ocular del conductor.", zh: "改善道路照明，同时减轻驾驶员眼疲劳。" }
      ],
      answer: 2,
      explanation: "Xenon（氙气灯）比 Halogen（卤素灯）更先进：光线更亮、色温更接近自然白光，因此既照得更清晰又不容易眼疲劳！",
      keyRule: "Xenon（X = eXcellent）全面升级：更亮 + 更护眼！",
      vocab: [{ en: "xenon lamps", es: "faros de xenón", zh: "氙气大灯" }, { en: "eye fatigue", es: "fatiga ocular", zh: "视觉疲劳" }]
    },
    {
      id: "REF-047", chapter: 4, source: "ref59", errorCategory: "trap",
      q: {
        en: "Can a passenger car use a high-occupancy vehicle (HOV / VAO) lane when carrying only the driver?",
        es: "¿Puede un turismo utilizar un carril VAO ocupado únicamente por el conductor?",
        zh: "仅载有驾驶员 1 人的私家车，在什么情况下可以使用 HOV / VAO 多乘员车道？"
      },
      options: [
        { en: "No, never.", es: "No, nunca.", zh: "绝不可以。" },
        { en: "Yes, if the vehicle displays the handicapped sign (V-15).", es: "Sí, si el vehículo lleva la señal V-15 de persona con discapacidad.", zh: "可以，如果车辆贴有 V-15 残障人士标志。" },
        { en: "Yes, if it is a non-priority vehicle on emergency service.", es: "Sí, si es un vehículo no prioritario en servicio de urgencia.", zh: "可以，如果是非优先车辆执行紧急任务。" }
      ],
      answer: 1,
      trapHint: "non-priority",
      explanation: "审题极细陷阱！选项 C 写的是「non-priority vehicle（非优先车辆）」——单人走 HOV/VAO 仅法定豁免「priority vehicle（警/救/消等优先紧急车）」、V-15 残障车、摩托车、>3.5t 大巴及养护车（零排放 V-25 须以可变信息板明确授权为准，出租车依路段授权）！",
      keyRule: "HOV 单人豁免：V-15 残障车、零排放车、摩托、优先紧急车（注意不是 non-priority！）。",
      vocab: [{ en: "HOV lane (VAO)", es: "carril VAO", zh: "多乘员车道" }, { en: "non-priority", es: "no prioritario", zh: "非优先（陷阱前缀！）" }]
    },
    {
      id: "REF-048", chapter: 15, source: "ref59", errorCategory: "rule",
      q: {
        en: "Is amphetamine use prohibited when driving?",
        es: "¿Está prohibido conducir tras haber consumido anfetaminas?",
        zh: "驾驶机动车时，是否禁止体内含有安非他命（amphetamine）？"
      },
      options: [
        { en: "Yes, always (it is a prohibited drug of abuse).", es: "Sí, siempre.", zh: "是的，一律禁止。" },
        { en: "Not if taken as part of a casual medical treatment without prescription.", es: "No, si forma parte de un tratamiento médico habitual.", zh: "如属医疗用途则不禁止。" },
        { en: "No, because they stimulate alertness.", es: "No, porque reducen el sueño.", zh: "不禁止，因为它能提神。" }
      ],
      answer: 0,
      explanation: "安非他命（amphetamine）、可卡因、大麻等属于违法兴奋/致幻毒品（drugs of abuse），会让司机过度自信、冲动冒险并在药效消退时突然崩溃昏睡，驾驶绝对零容忍！",
      keyRule: "毒品（大麻、可卡因、安非他命）驾驶绝对禁止，无提神借口！",
      vocab: [{ en: "amphetamine", es: "anfetamina", zh: "安非他命" }]
    },
    {
      id: "REF-049", chapter: 3, source: "ref59", errorCategory: "sign", signId: "R-301-fog",
      q: {
        en: "What does this speed limit sign (80) combined with the wavy-lines panel underneath mean?",
        es: "¿Qué significa esta señal de velocidad máxima (80) con el panel complementario inferior de niebla (S-890c)?",
        zh: "80 限速牌搭配下方「波浪状飘散线条」补充牌表示什么？"
      },
      options: [
        { en: "Do not exceed 80 km/h if the road is flooded.", es: "No superar 80 km/h si la calzada está inundada.", zh: "路面被水淹没时不得超过 80 km/h。" },
        { en: "Do not exceed 80 km/h in rain.", es: "No superar 80 km/h en caso de lluvia.", zh: "雨天不得超过 80 km/h。" },
        { en: "Do not exceed 80 km/h in fog.", es: "No superar 80 km/h en caso de niebla.", zh: "雾天不得超过 80 km/h。" }
      ],
      answer: 2,
      explanation: "S-890 气象补充牌（2025 新目录细分）：S-890a 雪花 = 雪（Snow）、S-890b 雨滴 = 雨（Rain）、S-890c 汽车+水平雾线 = 雾（Fog / Niebla），绝不是洪水（flooded）！且仅在雾天条件存在时 80 限速生效。",
      keyRule: "补充牌 S-890c（原 S-890）= 雾（fog，仅雾天生效），不是洪水！",
      vocab: [{ en: "fog", es: "niebla", zh: "雾" }, { en: "flooded", es: "inundado", zh: "被水淹没" }]
    },
    {
      id: "REF-050", chapter: 3, source: "ref59", errorCategory: "english",
      q: {
        en: "At a traffic light, both the circular red light and a green right-turn arrow are lit. Is it possible to drive on (go straight)?",
        es: "Están encendidos el semáforo rojo circular y una flecha verde hacia la derecha. ¿Se puede seguir de frente?",
        zh: "交通灯同时亮着「圆形红灯」和「向右绿色箭头」，可以直行（drive on）吗？"
      },
      options: [
        { en: "Yes.", es: "Sí.", zh: "可以。" },
        { en: "No.", es: "No.", zh: "不可以。" },
        { en: "Yes, but only from the left lane.", es: "Sí, pero solo desde el carril izquierdo.", zh: "可以，但只能从左侧车道直行。" }
      ],
      answer: 1,
      trapHint: "drive on",
      explanation: "英文易误解词：drive on = 继续直行！圆形红灯意味着所有方向默认禁止，仅额外放行绿箭头所指的那一个方向（且转向时仍须让行横向通行车辆与行人），绝不能直行！",
      keyRule: "红灯 + 绿箭头 = 仅放行箭头方向（且需让行），不能 drive on 直行！",
      vocab: [{ en: "drive on", es: "seguir de frente", zh: "直行" }]
    },
    {
      id: "REF-051", chapter: 7, source: "ref59", errorCategory: "rule",
      q: {
        en: "On a flat narrow road where priority is unmarked, a car towing a trailer meets a bus and neither knows who entered first. Which has right of way?",
        es: "En un estrechamiento llano sin señalizar coinciden un turismo con remolque y un autobús sin saberse quién entró primero. ¿Cuál tiene preferencia?",
        zh: "在平地无标志窄路，一辆带拖车的私家车与一辆公交大巴相遇且不知谁先进入，谁有优先权？"
      },
      options: [
        { en: "The car and trailer.", es: "El turismo con remolque.", zh: "带拖车的私家车。" },
        { en: "The bus.", es: "El autobús.", zh: "公交大巴。" },
        { en: "The one with the smaller engine.", es: "El de menor cilindrada.", zh: "排量更小的车。" }
      ],
      answer: 0,
      explanation: "平地窄路无标志会车，遵循「谁倒车越困难谁优先」原则！带拖车的组合车辆（conjunto de vehículos）有铰接点，倒车最难控制，因此优先级高于单体公交大巴！",
      keyRule: "平地窄路排序：带拖车的车 > 公交大巴 > 卡车 > 普通私家车。",
      vocab: [{ en: "towing a trailer", es: "arrastrando un remolque", zh: "牵引拖车" }]
    },
    {
      id: "REF-052", chapter: 6, source: "ref59", errorCategory: "rule",
      q: {
        en: "On which side must a vehicle overtake a tram travelling along the centre of a two-way road?",
        es: "¿Por qué lado se debe adelantar a un tranvía que circula por la zona central de una vía de doble sentido?",
        zh: "在双向道路中央行驶的有轨电车，其他车辆应从哪一侧超越它？"
      },
      options: [
        { en: "On either the right or the left.", es: "Indistintamente por la derecha o por la izquierda.", zh: "左侧或右侧都可以。" },
        { en: "On the left.", es: "Por la izquierda.", zh: "从左侧。" },
        { en: "On the right.", es: "Por la derecha.", zh: "从右侧。" }
      ],
      answer: 2,
      explanation: "右侧超车三大法定例外之一！双向道路上，电车左侧是对向来车，因此必须从「右侧」超越中央行驶的有轨电车（若为单向道路，才可左右任选一侧超车）。",
      keyRule: "双向路中央电车 = 必须从右侧超车（单向路才可左右超）。",
      vocab: [{ en: "tram", es: "tranvía", zh: "有轨电车" }]
    },
    {
      id: "REF-053", chapter: 3, source: "ref59", errorCategory: "sign", signId: "S-50",
      q: {
        en: "What does this lane sign (S-50e) with blue circles '70' on the middle and left arrows mean?",
        es: "¿Qué indica esta señal de carriles (S-50e) con círculos azules con el número 70 en el carril central e izquierdo?",
        zh: "这个蓝色车道指示牌（中间和左侧车道箭头上有蓝圈 70）表示什么？"
      },
      options: [
        { en: "70 km/h maximum speed limit in the middle and left lanes.", es: "Velocidad máxima de 70 km/h en el carril central e izquierdo.", zh: "中间和左车道最高限速 70 km/h。" },
        { en: "70 km/h minimum mandatory speed in the middle and left lanes.", es: "Velocidad mínima obligatoria de 70 km/h en el carril central e izquierdo.", zh: "中间和左车道最低强制速度 70 km/h。" },
        { en: "70 km/h maximum speed limit in the right-hand lane.", es: "Velocidad máxima de 70 km/h en el carril derecho.", zh: "右侧车道最高限速 70 km/h。" }
      ],
      answer: 1,
      explanation: "看圆圈颜色！蓝色圆圈 70 = 最低强制速度 70 km/h（minimum speed），速度达不到 70 的车辆只能留在最右侧车道；红圈才是最高限速！",
      keyRule: "蓝圈数字 = 最低速度（不得低于）；红圈数字 = 最高限速（不得超过）。",
      vocab: [{ en: "minimum speed", es: "velocidad mínima", zh: "最低速度" }]
    },
    {
      id: "REF-054", chapter: 2, source: "ref59", errorCategory: "rule",
      q: {
        en: "You obtained an A2 motorcycle licence one year ago and today you obtain a B car licence. For how long will the 0.3 g/l novice blood alcohol limit still apply to you?",
        es: "Obtuvo el permiso A2 hace un año y hoy obtiene el permiso B. ¿Durante cuánto tiempo deberá respetar la tasa de alcohol de 0,3 g/l como conductor novel?",
        zh: "你 1 年前拿到 A2 驾照，今天新拿到 B 照。你的新手酒精限值（血液 0.3 g/l）还剩多久？"
      },
      options: [
        { en: "None, your limit is already 0.5 g/l.", es: "Ninguno, su tasa ya es de 0,5 g/l.", zh: "已经不需要了，直接按 0.5 g/l。" },
        { en: "For one more year (until two years from your first licence).", es: "Durante un año más (hasta cumplir dos años desde el primer permiso).", zh: "再过 1 年（自第一本驾照起满 2 年）。" },
        { en: "For two more years starting today.", es: "Durante dos años más a partir de hoy.", zh: "从今天起重新计算 2 年。" }
      ],
      answer: 1,
      explanation: "与 #001 同原理！酒精新手严管期为 2 年，从「第一本驾照（A2）」起算，换/增驾 B 照不重置！已经过了 1 年，所以只剩 1 年。",
      keyRule: "酒精新手期 2 年从首本驾照算起，增驾不重置（2 − 1 = 还剩 1 年）。",
      vocab: [{ en: "first licence", es: "primer permiso", zh: "第一本驾照" }]
    },
    {
      id: "REF-055", chapter: 5, source: "ref59", errorCategory: "rule",
      q: {
        en: "What must be done when a broken-down vehicle can only travel at 50 km/h on a motorway and disrupts traffic?",
        es: "¿Qué debe hacer si su vehículo sufre una avería en autopista, circula a 50 km/h y perturba gravemente la circulación?",
        zh: "在高速公路上，车辆发生故障只能以 50 km/h 行驶且干扰交通时，必须怎么做？"
      },
      options: [
        { en: "Drive on the hard shoulder and leave the motorway at the first exit.", es: "Circular por el arcén y abandonar la autopista por la primera salida.", zh: "驶入路肩并从最近的第一个出口离开高速。" },
        { en: "Always stop immediately in the right lane.", es: "Detenerse inmediatamente en el carril derecho.", zh: "立即停在右侧行车道。" },
        { en: "Keep driving in the right-hand lane with hazard lights.", es: "Seguir circulando por el carril derecho.", zh: "继续留在右侧行车道行驶。" }
      ],
      answer: 0,
      explanation: "高速公路最低限速是 60 km/h，故障车以 50 km/h 行驶属于异常慢速且干扰交通 → 必须驶入右侧路肩，并从最近的第一个出口驶离高速！",
      keyRule: "高速故障车 <60 km/h → 走右侧路肩 + 从最近第一个出口下高速。",
      vocab: [{ en: "first exit", es: "primera salida", zh: "最近的第一个出口" }]
    },
    {
      id: "REF-056", chapter: 7, source: "ref59", errorCategory: "english", signId: "P-16b",
      q: {
        en: "Which vehicle has right of way on a steep slope (≥7%) where two vehicles meet on an unmarked narrow stretch and cannot pass?",
        es: "En un tramo de gran pendiente (≥7%) estrecho y sin señalizar donde dos vehículos no pueden cruzarse, ¿cuál tiene preferencia?",
        zh: "在无标志的陡坡窄路（坡度 ≥7%）两车无法同时通过时，哪辆车享有优先通行权？"
      },
      options: [
        { en: "The vehicle travelling uphill.", es: "El vehículo que circula en sentido ascendente (subida).", zh: "上坡行驶的车辆（uphill）。" },
        { en: "The vehicle travelling downhill.", es: "El vehículo que circula en sentido descendente (bajada).", zh: "下坡行驶的车辆（downhill）。" },
        { en: "The vehicle with the greater Maximum Authorised Mass.", es: "El vehículo de mayor Masa Máxima Autorizada.", zh: "最大允许总质量更大的车辆。" }
      ],
      answer: 0,
      trapHint: "uphill",
      explanation: "切勿选反 uphill / downhill！陡坡窄路（≥7%）：原则上是「上山车（uphill / ascendente）」优先，「下山车（downhill / descendente）」倒车让行（除非上坡车可更方便抵达避让港湾 apartadero）。",
      keyRule: "陡坡会车：uphill 上山优先 ↑，downhill 下山让行 ↓！",
      vocab: [{ en: "uphill", es: "sentido ascendente", zh: "上坡（优先！）" }, { en: "downhill", es: "sentido descendente", zh: "下坡（让行）" }]
    },
    {
      id: "REF-057", chapter: 3, source: "ref59", errorCategory: "sign", signId: "R-407b",
      q: {
        en: "What does this blue circular sign showing a moped (R-407b) mean at the start of a track?",
        es: "¿Qué indica esta señal circular azul con un ciclomotor (R-407b) al comienzo de una vía?",
        zh: "在道路起点看到这个蓝色圆形轻便摩托图标（R-407b），含义是什么？"
      },
      options: [
        { en: "No mopeds allowed.", es: "Prohibido el paso a ciclomotores.", zh: "禁止轻便摩托车。" },
        { en: "Mopeds only (mandatory/reserved for mopeds).", es: "Vía reservada exclusivamente para ciclomotores.", zh: "仅限轻便摩托车专用。" },
        { en: "Reserved for both cycles and mopeds.", es: "Reservada para ciclos y ciclomotores.", zh: "自行车和轻便摩托车共用专用道。" }
      ],
      answer: 1,
      explanation: "R-407a（自行车专用）和 R-407b（轻便摩托专用）是两个独立标志，不存在合体标志！蓝圈里只画了 moped，就只限 moped 专用。",
      keyRule: "蓝圈专用道：图里画什么就只允许什么，绝不脑补多出来的车型！",
      vocab: [{ en: "moped track", es: "vía para ciclomotores", zh: "轻便摩托车专用道" }]
    },
    {
      id: "REF-058", chapter: 3, source: "ref59", errorCategory: "sign", signId: "P-11a",
      q: {
        en: "What does this red X sign with an additional inverted V underneath (P-11a) indicate?",
        es: "¿Qué indica esta señal en forma de aspa roja con un ángulo adicional debajo (P-11a)?",
        zh: "这个红色大 X 下方再带一个 V 形折角的标志（P-11a）表示什么？"
      },
      options: [
        { en: "Moving bridge with barriers ahead.", es: "Puente móvil con barreras.", zh: "前方有栏杆的开启式桥梁。" },
        { en: "Level crossing with NO barriers and MORE than one rail line.", es: "Paso a nivel sin barreras de más de una vía férrea.", zh: "无栏杆且包含多条铁轨的铁路道口。" },
        { en: "Level crossing with barriers ahead.", es: "Paso a nivel con barreras.", zh: "前方有栏杆的铁路道口。" }
      ],
      answer: 1,
      trapHint: "NO barriers and MORE than one",
      explanation: "高频二错预警！红色大 X = 无栏杆铁路道口（no barriers）；下方多一个折角 V = 多条铁轨（more than one rail line）。有栏杆的标志一定会直接画栅栏！",
      keyRule: "红大 X = 无栏杆；红大 X + 下方 V = 无栏杆 + 多条铁轨！",
      vocab: [{ en: "rail line", es: "vía férrea", zh: "铁路轨道" }]
    },
    {
      id: "REF-059", chapter: 2, source: "ref59", errorCategory: "rule",
      q: {
        en: "Which sanction is imposed on the owner of an uninsured car circulating on public roads?",
        es: "¿Qué sanción conlleva circular con un vehículo sin el seguro obligatorio?",
        zh: "驾驶未购买强制保险的汽车上路，车主会面临什么处罚？"
      },
      options: [
        { en: "Only a fixed minor fine of €300.", es: "Únicamente una multa fija de 300 €.", zh: "仅处 300 欧元固定轻罚。" },
        { en: "A fine and loss of points on the driving licence.", es: "Multa económica y pérdida de puntos del permiso.", zh: "罚款并扣除驾照积分。" },
        { en: "A heavy fine (€601–€3,005) and vehicle immobilization/impoundment (no points lost).", es: "Multa económica e inmovilización/depósito del vehículo (sin pérdida de puntos).", zh: "高额罚款并扣车（不扣驾照分）。" }
      ],
      answer: 2,
      trapHint: "no points lost",
      explanation: "记住这个黄金区分：驾照扣分只针对「危险驾驶行为」（超速、酒驾、闯红灯、玩手机等）；而「车辆行政手续缺失」（没买保险、没做 ITV 年检）属于车主责任，处罚是罚款 + 扣车（immobilization），不扣驾照分！",
      keyRule: "没保险 / 没年检 = 罚款 + 扣车，不扣驾照分！",
      vocab: [{ en: "vehicle immobilization", es: "inmovilización del vehículo", zh: "扣车" }]
    }
  ];

  window.DGT_DATA.QUESTIONS.push(...REF59);
})();
