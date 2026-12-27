// DGT Permiso B Official-Style Trilingual Question Bank — Part B (Chapters 9–17 + 2026 Reforms)
window.DGT_DATA = window.DGT_DATA || {};
window.DGT_DATA.QUESTIONS = window.DGT_DATA.QUESTIONS || [];

(function () {
  const BANK_B = [
    // ==================== CHAPTER 9: Vehicle Lighting ====================
    {
      id: "CH9-01", chapter: 9, source: "official", errorCategory: "rule",
      q: { en: "When is it permitted to use the rear fog light (luz antiniebla trasera)?", es: "¿Cuándo es obligatorio/permitido encender la luz antiniebla trasera?", zh: "后雾灯（rear fog light）允许且应当在什么天气条件下开启？" },
      options: [
        { en: "In light rain or light mist.", es: "Con lluvia ligera o neblina.", zh: "下小雨或薄雾时即可开。" },
        { en: "ONLY under ESPECIALLY unfavourable weather conditions (dense fog, heavy rain, heavy snow, dense clouds of smoke or dust).", es: "Únicamente en condiciones meteorológicas o ambientales ESPECIALMENTE desfavorables (niebla espesa, lluvia muy intensa, fuerte nevada o nubes densas de humo/polvo).", zh: "仅在「特别恶劣」天气（浓雾、暴雨、暴雪、浓烟/浓尘）下才可且必须开启！" },
        { en: "Every night on motorways.", es: "Todas las noches en autopista.", zh: "每晚跑高速都开。" }
      ],
      answer: 1,
      trapHint: "ESPECIALLY unfavourable",
      explanation: "前后雾灯核心区分：前雾灯（选配）适用于雾、大雨（lluvia intensa，普通小雨不可！）、雪、烟尘及夜间设连续弯标志的 ≤6.5m 窄弯；后雾灯（强制配备）亮度极强容易晃瞎后车，只允许在「特别恶劣（especialmente desfavorables）」天气（浓雾/暴雨/暴雪/浓烟）下开！",
      keyRule: "前雾灯：雾/大雨/雪/烟尘（小雨不可！）；后雾灯仅限「特别恶劣（浓雾/暴雨/暴雪/浓烟）」！"
    },
    {
      id: "CH9-02", chapter: 9, source: "official", errorCategory: "rule",
      q: { en: "May a vehicle circulate at night using ONLY position (side) lights?", es: "¿Puede circular un vehículo de noche utilizando únicamente las luces de posición?", zh: "夜间行车时，可以「只开」示廓灯（position lights）行驶吗？" },
      options: [
        { en: "Yes, on well-lit urban streets.", es: "Sí, en vías urbanas bien iluminadas.", zh: "可以，在路灯明亮的城区可以。" },
        { en: "No, position lights are NEVER enough to drive with; dipped headlights must also be on.", es: "No, nunca se puede circular solo con las luces de posición; deben acompañarse al menos de las de cruce.", zh: "绝不可以！示廓灯只能用于被看见/停车，行车必须同时开近光灯！" },
        { en: "Yes, below 30 km/h.", es: "Sí, a menos de 30 km/h.", zh: "低于 30 km/h 时可以。" }
      ],
      answer: 1,
      explanation: "铁律：任何情况下都禁止「仅开示廓灯」行驶！夜间行车（哪怕路灯通明）至少要开「示廓灯 + 近光灯」。",
      keyRule: "绝不可仅开示廓灯行驶！夜间行车最少近光灯。"
    },
    {
      id: "CH9-03", chapter: 9, source: "official", errorCategory: "rule",
      q: { en: "When may high-beam (long-range) headlights be used?", es: "¿Cuándo está permitido utilizar el alumbrado de largo alcance (carretera)?", zh: "远光灯（high-beam headlights）允许在什么场景下使用？" },
      options: [
        { en: "On insufficiently lit interurban roads (out of town), provided there is no risk of dazzling other road users.", es: "En vías interurbanas insuficientemente iluminadas, siempre que no exista posibilidad de deslumbrar a otros usuarios.", zh: "城外照明不足的道路上（时速 >40 km/h 强制使用），且不会炫目对向或前车时。" },
        { en: "Inside any urban street at night.", es: "En cualquier calle urbana de noche.", zh: "城区夜间随时可用。" },
        { en: "When stopped or parked at night.", es: "Cuando el vehículo está parado o estacionado.", zh: "夜间路边停车时。" }
      ],
      answer: 0,
      explanation: "城区（zona urbana）绝对禁止使用远光灯（即便没路灯！）；城外照明不足路段时速 >40 km/h 应开远光灯，会车/跟车/见行人有眩目风险须立刻切回近光灯！",
      keyRule: "远光灯：城内绝对禁止；城外暗路无眩目时使用！"
    },
    {
      id: "CH9-04", chapter: 9, source: "official", errorCategory: "rule",
      q: { en: "When must motorcycles keep their dipped (short-range) headlights switched on?", es: "¿Cuándo deben llevar encendida la luz de cruce las motocicletas?", zh: "摩托车在什么时间必须开启近光灯？" },
      options: [
        { en: "Only from sunset to sunrise.", es: "Solo entre la puesta y la salida del sol.", zh: "仅夜间。" },
        { en: "At ALL times, day and night, on every road.", es: "Durante todo el día y la noche, en cualquier tipo de vía.", zh: "全天候（无论白天黑夜、任何道路）必须常亮近光灯！" },
        { en: "Only on motorways.", es: "Solo en autopistas.", zh: "仅在高速上。" }
      ],
      answer: 1,
      explanation: "摩托车体积小易被忽视，法律强制要求摩托车白天黑夜在任何道路行驶都必须全程开启近光灯！",
      keyRule: "摩托车 = 全天候 24 小时强制开近光灯！"
    },
    {
      id: "CH9-05", chapter: 9, source: "official", errorCategory: "rule",
      q: { en: "If you are dazzled by an oncoming vehicle's high-beam headlights at night, what should you do?", es: "Si sufre un deslumbramiento por los faros de un vehículo que circula de frente de noche, ¿qué debe hacer?", zh: "夜间被对向远光灯晃眼眩目（dazzled）时，正确应对方式是什么？" },
      options: [
        { en: "Flash your own high beams continuously and steer left.", es: "Encender sus luces largas de forma continua.", zh: "一直开远光灯晃回去。" },
        { en: "Look slightly toward the right edge of the road, reduce speed (even stopping if necessary) without leaving your lane.", es: "Dirigir la mirada hacia el borde derecho de la calzada, reducir la velocidad (incluso hasta detenerse si es preciso) sin salirse de su carril.", zh: "视线移向道路右侧边缘线，减速（必要时安全停稳），切勿偏离本车道！" },
        { en: "Close both eyes for two seconds.", es: "Cerrar los ojos dos segundos.", zh: "闭眼两秒。" }
      ],
      answer: 1,
      explanation: "防眩目标准操作：视线看右侧白线（不要直视对方大灯！）+ 减速（看不清时可在车道内停下）。",
      keyRule: "被远光晃眼 = 看右侧白线 + 减速稳方向！"
    },
    {
      id: "CH9-06", chapter: 9, source: "official", errorCategory: "rule",
      q: { en: "On narrow winding roads (width ≤6.5 m with successive bends sign) at night, may you use front fog lights even without fog?", es: "En vías estrechas (≤6,5 m) con muchas curvas señalizadas, de noche y sin niebla, ¿puede usar las luces antiniebla delanteras?", zh: "夜间行驶在标有连续弯道的窄路（宽 ≤6.5 米）时，即使没起雾，可以开「前雾灯」辅助照明吗？" },
      options: [
        { en: "Yes, front fog lights are permitted at night on narrow winding roads to improve lateral visibility.", es: "Sí, pueden usarse de noche en tramos estrechos con sucesión de curvas para iluminar mejor los bordes.", zh: "可以！前雾灯照射范围更宽，法律允许夜间窄弯路使用（但后雾灯仍禁止！）。" },
        { en: "No, fog lights can only be used in fog.", es: "No, solo se usan con niebla.", zh: "不可以，没雾绝不能开。" },
        { en: "Yes, both front and rear fog lights must be turned on.", es: "Sí, tanto delanteras como traseras.", zh: "前后雾灯都要开。" }
      ],
      answer: 0,
      explanation: "高频冷门细节：夜间走窄路（≤6.5m）连续弯道时，即使无雾也允许开启「前雾灯」（与近光或远光配合），但绝不能开后雾灯！",
      keyRule: "窄弯夜路无雾：可开「前雾灯」，禁开后雾灯！"
    },

    // ==================== CHAPTER 10: Active Safety & ADAS ====================
    {
      id: "CH10-01", chapter: 10, source: "official", errorCategory: "number",
      q: { en: "What is the legal minimum tyre tread depth for a passenger car in Spain?", es: "¿Cuál es la profundidad mínima legal del dibujo de los neumáticos de un turismo?", zh: "西班牙法律规定私家车轮胎花纹的最低法定深度是多少？" },
      options: [
        { en: "1.0 mm.", es: "1,0 mm.", zh: "1.0 毫米。" },
        { en: "1.6 mm (though replacing below 3 mm is recommended).", es: "1,6 mm (aunque se recomienda cambiarlos por debajo de 3 mm).", zh: "1.6 毫米（建议低于 3 mm 时更换）。" },
        { en: "3.5 mm.", es: "3,5 mm.", zh: "3.5 毫米。" }
      ],
      answer: 1,
      explanation: "必背数字：私家车、轻型货车、挂车轮胎花纹法定底线 = 1.6 mm！（注：轻便摩托与部分两轮摩托法律只要求有清晰花纹，无 1.6mm 硬性规定，但私家车一定是 1.6 mm）。",
      keyRule: "私家车轮胎花纹法定底线 = 1.6 mm！"
    },
    {
      id: "CH10-02", chapter: 10, source: "official", errorCategory: "rule",
      q: { en: "If your car's tyres have TOO LOW air pressure (under-inflated), what happens?", es: "Si los neumáticos llevan una presión INFERIOR a la recomendada, ¿qué ocurre?", zh: "如果汽车轮胎气压「过低（胎压不足）」，会导致什么后果？" },
      options: [
        { en: "Faster wear in the CENTRE of the tread and lower fuel consumption.", es: "Mayor desgaste en el centro de la banda y menor consumo.", zh: "胎面中央磨损更快且更省油。" },
        { en: "Faster wear on the EDGES (shoulders), overheating/blowout risk, and HIGHER fuel consumption.", es: "Mayor desgaste por los bordes laterales, mayor riesgo de reventón y MAYOR consumo de combustible.", zh: "胎面两侧胎肩磨损加剧、胎温升高易爆胎，且油耗增加！" },
        { en: "Better grip in heavy rain.", es: "Mejor agarre en lluvia intensa.", zh: "雨天抓地力更好。" }
      ],
      answer: 1,
      explanation: "胎压高低对比：① 胎压过低 → 胎面塌陷，两侧（edges）磨损 + 易过热爆胎 + 滚动阻力大费油；② 胎压过高 → 胎面鼓起，中间（centre）磨损 + 接触面减小降低抓地力！且胎压必须在「冷胎（en frío）」时测量！",
      keyRule: "低压磨两边费油易爆胎；高压磨中间抓地差；测胎压必冷胎！"
    },
    {
      id: "CH10-03", chapter: 10, source: "official", errorCategory: "rule",
      q: { en: "If you replace only TWO tyres on a car, on which axle is it safest to mount the NEW tyres?", es: "Si sustituye únicamente dos neumáticos del turismo, ¿en qué eje conviene montar los neumáticos NUEVOS?", zh: "如果只更换两条新轮胎，装在哪个车轴上更安全？" },
      options: [
        { en: "On the rear axle (to reduce the risk of uncontrollable rear-wheel skid/oversteer).", es: "En el eje trasero.", zh: "装在后轴（无论前驱后驱，防止更难控制的甩尾侧滑）！" },
        { en: "Always on the front axle.", es: "Siempre en el eje delantero.", zh: "永远装在前轴。" },
        { en: "One on the front left and one on the rear right.", es: "Uno delante y otro detrás en diagonal.", zh: "对角线安装。" }
      ],
      answer: 0,
      explanation: "DGT 安全共识：无论前驱还是后驱车，新胎装在「后轴（rear axle）」最安全！因为前轮打滑可通过松油门微调救回，而后轮突然失控甩尾极难挽救！",
      keyRule: "只换两条新胎 = 优先装「后轴（eje trasero）」！"
    },
    {
      id: "CH10-04", chapter: 10, source: "official", errorCategory: "rule",
      q: { en: "What is the role of the ADAS system known as ISA (Intelligent Speed Assistance)?", es: "¿Cuál es la función del sistema ADAS denominado ISA (Asistente Inteligente de Velocidad)?", zh: "现代汽车 ADAS 辅助系统中的「ISA（智能限速辅助）」有什么功能？" },
      options: [
        { en: "It reads speed limit signs via camera/GPS and alerts or assists the driver not to exceed the legal speed limit.", es: "Reconoce los límites de velocidad mediante cámara/GPS y avisa o ayuda al conductor a respetar el límite.", zh: "通过摄像头和地图识别道路限速，提醒并辅助驾驶员不超速。" },
        { en: "It automatically inflates flat tyres.", es: "Infla automáticamente los neumáticos pinchados.", zh: "自动给轮胎充气。" },
        { en: "It replaces the need for the driver to pay attention to road signs.", es: "Permite al conductor dejar de mirar las señales.", zh: "让司机不用再看路牌。" }
      ],
      answer: 0,
      explanation: "近年来 DGT 新考纲频繁考 ADAS！ISA = 智能限速辅助；AEB = 自动紧急制动；LKA = 车道保持辅助；DDR = 疲劳与分心监测；BSM = 盲区预警。注意：任何 ADAS 都只是辅助，绝不能替代驾驶员责任！",
      keyRule: "ADAS 考点：ISA 限速、AEB 急刹、LKA 车道保持、DDR 疲劳监测；均不能替代司机注意力！"
    },
    {
      id: "CH10-05", chapter: 10, source: "official", errorCategory: "rule",
      q: { en: "What effect do worn-out shock absorbers (amortiguadores) have on driving safety?", es: "¿Qué consecuencias provocan unos amortiguadores en mal estado?", zh: "减震器（shock absorbers）老化损坏会带来哪些安全隐患？" },
      options: [
        { en: "Longer braking distance, higher risk of aquaplaning, and headlights bobbing/dazzling oncoming drivers.", es: "Aumenta la distancia de frenado, mayor riesgo de aquaplaning y los faros oscilan deslumbrando.", zh: "刹车距离变长、更易发生水滑，且夜间灯光晃动晃眼对向车！" },
        { en: "Shorter braking distance and firmer cornering.", es: "Acorta la distancia de frenado.", zh: "缩短刹车距离。" },
        { en: "Only passenger discomfort, with zero safety impact.", es: "Solo afecta a la comodidad sin influir en la seguridad.", zh: "只影响舒适度，不影响安全。" }
      ],
      answer: 0,
      explanation: "减震器属于主动安全核心部件，老化后车轮弹跳贴地不稳 → 刹车距离拉长、水滑提前、车头点头、大灯上下晃动！",
      keyRule: "减震器坏 = 刹车长 + 易水滑 + 大灯晃！"
    },

    // ==================== CHAPTER 11: Passive Safety ====================
    {
      id: "CH11-01", chapter: 11, source: "official", errorCategory: "number",
      q: { en: "How should the car headrest (reposacabezas) be adjusted to prevent whiplash injuries in a rear-end collision?", es: "¿Cómo debe regularse el reposacabezas para prevenir el latigazo cervical?", zh: "为了防止追尾时的颈部挥鞭伤，头枕应如何正确调节？" },
      options: [
        { en: "Top edge level with the top of your head, and distance from the back of the head ≤4 cm.", es: "Parte superior a la altura de la parte superior de la cabeza y a una distancia máxima de 4 cm.", zh: "顶部与头顶齐平，且与后脑勺距离不超过 4 厘米！" },
        { en: "Resting directly behind the neck, 15 cm away from the head.", es: "A la altura de la nuca y a 15 cm de distancia.", zh: "顶在脖子后面，离头 15 厘米。" },
        { en: "Removed completely for better rear visibility.", es: "Retirarlo para ver mejor hacia atrás.", zh: "拆掉以提高后方视野。" }
      ],
      answer: 0,
      explanation: "头枕不是用来靠着睡觉的，而是被动安全保命装置！中心应对准眼睛/耳朵水平高度（顶部齐平头顶），与后脑间距 ≤4 cm，防止追尾颈椎折断（whiplash / latigazo cervical）。",
      keyRule: "头枕 = 顶部齐头顶、距后脑 ≤4 cm，专防颈部挥鞭伤！"
    },
    {
      id: "CH11-02", chapter: 11, source: "official", errorCategory: "rule",
      q: { en: "Must a pregnant woman wear a seatbelt when driving or travelling as a passenger?", es: "¿Están obligadas las mujeres embarazadas a llevar el cinturón de seguridad?", zh: "孕妇在开车或乘车时，是否必须系安全带？" },
      options: [
        { en: "No, pregnancy automatically exempts you from wearing a seatbelt.", es: "No, el embarazo exime automáticamente.", zh: "不需要，怀孕自动豁免。" },
        { en: "Yes, it is mandatory (unless holding a specific medical exemption certificate); the lower strap must sit below the belly across the hips.", es: "Sí, es obligatorio (salvo certificado médico); la banda abdominal debe colocarse por debajo del vientre sobre las caderas.", zh: "必须系！（除非持有专门医生豁免证明）；下段腰带须置于腹部下方胯骨处，绝不能勒在肚子上！" },
        { en: "Only in the back seat.", es: "Solo en los asientos traseros.", zh: "仅坐后排才系。" }
      ],
      answer: 1,
      explanation: "经典旧规陷阱！多年前的豁免早已取消：现在孕妇无论驾驶还是乘车都「强制系安全带」，腰带穿过小腹下方紧贴骨盆，肩带从胸部中间穿过！",
      keyRule: "孕妇必须系安全带！下带放肚下压胯骨，除非持医生证明。"
    },
    {
      id: "CH11-03", chapter: 11, source: "official", errorCategory: "number",
      q: { en: "To allow the steering wheel airbag to deploy safely without causing injury, what minimum distance should be maintained between your chest and the steering wheel?", es: "Para que el airbag frontal actúe de forma segura, ¿qué distancia mínima debe existir entre el torso y el volante?", zh: "为了防止正面安全气囊弹出时击伤胸脸，驾驶员胸部与方向盘中心应保持至少多少厘米？" },
      options: [
        { en: "At least 10 cm.", es: "Al menos 10 cm.", zh: "至少 10 厘米。" },
        { en: "At least 25 cm.", es: "Al menos 25 cm.", zh: "至少 25 厘米。" },
        { en: "At least 60 cm.", es: "Al menos 60 cm.", zh: "至少 60 厘米。" }
      ],
      answer: 1,
      explanation: "安全气囊爆开速度超 200 km/h，胸部距方向盘至少保持 25 cm（且双手握 9 点与 3 点或 10 点与 2 点，绝不交叉捂住气囊中心），且气囊必须配合安全带才能发挥保护作用！",
      keyRule: "气囊与胸部距 ≥25 cm，绝不能替代安全带！"
    },
    {
      id: "CH11-04", chapter: 11, source: "official", errorCategory: "rule",
      q: { en: "Which of the following is an exception where a driver does NOT have to wear a seatbelt on ANY road (urban or interurban)?", es: "¿En cuál de estos casos está exento el conductor de llevar el cinturón en CUALQUIER vía?", zh: "以下哪种情形允许驾驶员在「任何道路（含城外）」短暂免系安全带？" },
      options: [
        { en: "When performing a reversing or parking maneuver.", es: "Al efectuar la maniobra de marcha atrás o de estacionamiento.", zh: "进行倒车或停车入位操作时。" },
        { en: "When driving a taxi on a motorway.", es: "Al conducir un taxi en autopista.", zh: "出租车跑高速时（出租车免系仅限城区！）。" },
        { en: "When driving less than 1 kilometre.", es: "En trayectos menores de 1 km.", zh: "路程少于 1 公里时。" }
      ],
      answer: 0,
      explanation: "牢记全道路 vs 仅城区安全带豁免：全道路（城内+城外）仅「倒车/停车操作」及「医疗证明」；出租车、短距装卸送货员、驾校教练仅在「城区内」豁免！",
      keyRule: "全路免系带 = 倒车/停车 + 医疗证明；出租/送货/教练仅限城区！"
    },

    // ==================== CHAPTER 12: Mechanics & 2026 Mandatory Equipment ====================
    {
      id: "CH12-01", chapter: 12, source: "dgt2026", errorCategory: "rule", signId: "V-16",
      q: { en: "Since January 1, 2026, what emergency hazard-warning device is mandatory in Spanish passenger cars to replace traditional warning triangles?", es: "Desde el 1 de enero de 2026, ¿qué dispositivo de preseñalización de peligro es obligatorio en los turismos en sustitución de los triángulos?", zh: "【2026 重磅新规】自 2026 年 1 月 1 日起，西班牙私家车必须配备什么应急装置以正式取代传统三角警示牌？" },
      options: [
        { en: "A geolocated connected V-16 emergency beacon linked to DGT 3.0.", es: "Una baliza luminosa V-16 conectada y geolocalizada con DGT 3.0.", zh: "具备地理定位并联网 DGT 3.0 平台的 V-16 应急警示灯。" },
        { en: "Any non-connected flashing orange torch.", es: "Cualquier linterna naranja sin conectividad.", zh: "任意不联网的橙色闪光手电。" },
        { en: "Three traditional warning triangles.", es: "Tres triángulos de peligro tradicionales.", zh: "三个传统三角牌。" }
      ],
      answer: 0,
      explanation: "2026 年 1 月 1 日起，旧式三角警示牌与未联网的 V-16 灯均不再合规！必须随车携带已认证联网 DGT 3.0 的 V-16 警示灯：故障时无需下车，直接从车窗伸手吸附在车顶最高处即可 360° 闪烁并自动上报精准坐标！",
      keyRule: "2026 起唯一合法：联网 DGT 3.0 的 V-16 警示灯（无需下车放车顶）！"
    },
    {
      id: "CH12-02", chapter: 12, source: "official", errorCategory: "rule",
      q: { en: "Where should the mandatory reflective vest (chaleco reflectante) be kept inside the car?", es: "¿Dónde debe guardarse el chaleco reflectante obligatorio?", zh: "强制随车携带的反光背心（reflective vest）应当放在哪里？" },
      options: [
        { en: "In the boot (trunk) next to the spare wheel.", es: "En el maletero junto a la rueda de repuesto.", zh: "放后备箱备胎旁边。" },
        { en: "Inside the passenger cabin (e.g., glovebox or door pocket) so you can put it on BEFORE getting out of the vehicle.", es: "En el interior del habitáculo para poder ponérselo ANTES de salir del vehículo.", zh: "放在驾驶舱内（手套箱/门兜），以便下车前就穿在身上！" },
        { en: "Hanging over the rear window.", es: "Colgado en la luneta trasera.", zh: "挂在后窗挡住视线。" }
      ],
      answer: 1,
      explanation: "法规定要求在城外下车踏上车行道或路肩前就必须已穿好反光背心！放后备箱会导致下车拿背心时没穿背心（既危险又违法）！",
      keyRule: "反光背心放驾驶舱内，下车前先穿好！"
    },
    {
      id: "CH12-03", chapter: 12, source: "official", errorCategory: "rule",
      q: { en: "Under what conditions should you check the engine oil level with the dipstick?", es: "¿En qué condiciones debe comprobarse el nivel de aceite del motor con la varilla?", zh: "使用机油尺检查发动机机油液位时，车辆应处于什么状态？" },
      options: [
        { en: "On level ground, with the engine OFF and cold (or cooled for several minutes).", es: "En terreno llano, con el motor parado y en frío.", zh: "停在平地上、发动机熄火并冷却静置后检查。" },
        { en: "With the engine idling at high RPM.", es: "Con el motor encendido y acelerando.", zh: "发动机怠速运转时检查。" },
        { en: "Parked uphill so the oil flows backward.", es: "Estacionado cuesta arriba.", zh: "停在斜坡上检查。" }
      ],
      answer: 0,
      explanation: "热机或运转时大量机油还在缸体上方循环，测不准！必须停平地、熄火冷机，液位应在 MIN 与 MAX 刻度之间。",
      keyRule: "查机油 = 平地 + 熄火冷机；查胎压 = 冷胎！"
    },
    {
      id: "CH12-04", chapter: 12, source: "official", errorCategory: "rule",
      q: { en: "What does blue-ish smoke coming out of the exhaust pipe usually indicate?", es: "¿Qué suele indicar la salida de humo de color AZULADO por el tubo de escape?", zh: "汽车排气管冒出「淡蓝色」烟雾通常说明什么故障？" },
      options: [
        { en: "Excess fuel in the mixture (rich mixture).", es: "Exceso de carburante (humo negro).", zh: "混合气过浓（那是黑烟！）。" },
        { en: "The engine is burning lubricating oil.", es: "Que el motor está quemando aceite lubricante.", zh: "发动机在烧机油！" },
        { en: "Normal condensation on a cold morning.", es: "Condensación normal de agua (humo blanco).", zh: "冷天水蒸气凝结（那是白烟！）。" }
      ],
      answer: 1,
      explanation: "排气管烟色三联考点：黑烟 = 燃烧不充分/空气滤芯堵/费油；蓝烟 = 烧机油；浓白烟（热车后不散）= 烧冷却液/缸垫漏水！",
      keyRule: "排气管烟色：黑 = 费油滤芯堵 ｜ 蓝 = 烧机油 ｜ 浓白 = 烧冷却液。"
    },

    // ==================== CHAPTER 13: Vehicle Controls ====================
    {
      id: "CH13-01", chapter: 13, source: "official", errorCategory: "rule",
      q: { en: "When descending a long, steep downhill slope, what is the safest braking technique?", es: "Al descender una pendiente prolongada y pronunciada, ¿cómo debe frenar de forma segura?", zh: "驾驶下长陡坡时，最安全且防刹车过热失效的做法是什么？" },
      options: [
        { en: "Put the gear in neutral and press the foot brake continuously.", es: "Poner punto muerto y pisar continuamente el freno.", zh: "挂空挡一直踩刹车（极其危险！）。" },
        { en: "Engage a lower gear to use engine braking, supplemented by brief gentle applications of the foot brake.", es: "Seleccionar una marcha corta para aprovechar el freno motor y apoyar suavemente con el freno de servicio.", zh: "提前挂入低挡利用发动机制动，配合短暂轻踩脚刹！" },
        { en: "Pull the handbrake partially while coasting.", es: "Tirar parcialmente del freno de mano.", zh: "拉一半手刹滑行。" }
      ],
      answer: 1,
      explanation: "长下坡空挡踩死刹车会导致刹车片剧烈过热产生热衰减（fading）彻底失灵！必须挂低挡用发动机制动（freno motor）控速。",
      keyRule: "下长坡严禁空挡滑行，挂低挡用「发动机制动」防热衰减！"
    },
    {
      id: "CH13-02", chapter: 13, source: "official", errorCategory: "rule",
      q: { en: "On the instrument dashboard, what does a RED warning light that stays illuminated while driving indicate?", es: "En el cuadro de instrumentos, ¿qué indica un testigo de color ROJO que permanece encendido durante la marcha?", zh: "行车过程中仪表盘上「红色」故障警告灯持续亮起，代表什么？" },
      options: [
        { en: "A serious malfunction or safety hazard (e.g., oil pressure, overheating, brake failure); stop safely as soon as possible.", es: "Una avería grave o peligro; debe detener el vehículo de forma segura lo antes posible.", zh: "严重故障或安全危险（如缺机油压力、高温、刹车故障），应尽快安全停车检查！" },
        { en: "High-beam headlights are turned on.", es: "Que las luces largas están encendidas (azul).", zh: "远光灯已开启（那是蓝色灯！）。" },
        { en: "Eco-driving mode is active.", es: "Que el modo ecológico está activado (verde).", zh: "经济模式开启（那是绿色灯！）。" }
      ],
      answer: 0,
      explanation: "仪表灯色标：红 = 严重故障/危险（立刻安全停车）；黄/橙 = 警示/需检修或某些系统介入；绿 = 正常开启（近光/转向/前雾）；蓝 = 远光灯开启！",
      keyRule: "仪表灯：红急停、黄警示、绿正常、蓝远光！"
    },

    // ==================== CHAPTER 14: Eco-Driving & Pollution ====================
    {
      id: "CH14-01", chapter: 14, source: "official", errorCategory: "rule",
      q: { en: "According to eco-driving (efficient driving) principles, how should you use 1st gear and when should you shift up in a petrol car?", es: "Según las técnicas de conducción eficiente en un turismo de gasolina, ¿cómo debe usar la 1.ª marcha y cuándo cambiar a marchas superiores?", zh: "按照经济环保驾驶原则，汽油车一挡该怎么用、多少转速升挡最省油？" },
      options: [
        { en: "Use 1st gear only to start moving (approx. 6 metres / 2 seconds), then shift up between 2,000 and 2,500 rpm.", es: "Usar la 1.ª solo para iniciar la marcha (unos 6 m) y cambiar de marcha entre 2.000 y 2.500 rpm.", zh: "一挡仅用于起步（约 6 米/2 秒），汽油车 2000–2500 转及时升挡！" },
        { en: "Accelerate in 1st gear up to 4,500 rpm to warm the engine.", es: "Acelerar en primera hasta 4.500 rpm.", zh: "一挡拉到 4500 转暖机。" },
        { en: "Always start moving in 2nd gear on dry roads.", es: "Iniciar siempre la marcha en segunda.", zh: "平路干地永远二挡起步。" }
      ],
      answer: 0,
      explanation: "经济驾驶必考数字：1 挡只起步（6 米/2 秒）；换挡转速：汽油车 2,000–2,500 rpm，柴油车 1,500–2,000 rpm！尽量高挡低转速行驶。",
      keyRule: "省油升挡：汽油 2000–2500 转，柴油 1500–2000 转，一挡只走 6 米！"
    },
    {
      id: "CH14-02", chapter: 14, source: "official", errorCategory: "rule",
      q: { en: "When decelerating towards a red light, which technique consumes LESS fuel and is safer?", es: "Al decelerar acercándose a un semáforo en rojo, ¿qué técnica consume MENOS combustible y es más segura?", zh: "接近红灯减速滑行时，哪种方式更省油且更安全？" },
      options: [
        { en: "Lift off the accelerator while KEEPING a gear engaged (engine braking cuts fuel injection to near zero).", es: "Levantar el pie del acelerador manteniendo una marcha engranada (consumo casi nulo).", zh: "松开油门但「保持带挡滑行」（现代电喷发动机停止喷油，油耗近乎 0 且保留发动机制动）！" },
        { en: "Shift into neutral and coast.", es: "Poner punto muerto y dejarse llevar.", zh: "挂空挡滑行（怠速仍喷油，更费油且不安全！）。" },
        { en: "Keep the clutch pedal pressed down the entire time.", es: "Mantener pisado el embrague todo el tiempo.", zh: "全程踩住离合器。" }
      ],
      answer: 0,
      explanation: "反直觉高分题！空挡滑行时发动机必须持续喷油维持怠速，反而费油还失去发动机制动；带挡松油门（车速 >20 km/h）时电脑直接断油，油耗为 0！",
      keyRule: "带挡松油滑行 = 0 油耗最省油；空挡滑行既费油又危险！"
    },
    {
      id: "CH14-03", chapter: 14, source: "official", errorCategory: "rule",
      q: { en: "Which of these actions INCREASES fuel consumption on a motorway?", es: "¿Cuál de estas acciones AUMENTA el consumo de combustible en autopista?", zh: "在高速公路行驶时，以下哪项操作会显著增加油耗？" },
      options: [
        { en: "Driving with the windows fully open or carrying an empty roof rack (increases aerodynamic drag).", es: "Circular con las ventanillas bajadas o llevar la baca vacía en el techo.", zh: "大开车窗行驶或车顶装着空行李架（大幅增加风阻）。" },
        { en: "Keeping tyres at the manufacturer's recommended pressure.", es: "Mantener los neumáticos a la presión recomendada.", zh: "保持标准胎压。" },
        { en: "Using higher gears at steady moderate speed.", es: "Circular en marchas largas a velocidad constante.", zh: "高挡匀速行驶。" }
      ],
      answer: 0,
      explanation: "高速时车顶空行李架（baca vacía）可增加高达 20–35% 风阻油耗；开窗在 >80 km/h 时也比合理开空调更费油！",
      keyRule: "空行李架拆掉、高速关窗适度开空调（21–23°C）最省油！"
    },

    // ==================== CHAPTER 15: Psychophysical State ====================
    {
      id: "CH15-01", chapter: 15, source: "dgt2026", errorCategory: "number",
      q: { en: "What is the current legal maximum alcohol limit for a GENERAL experienced driver (licence ≥2 years) in Spain?", es: "¿Cuál es actualmente la tasa máxima legal de alcohol para un conductor GENERAL (permiso ≥2 años) en España?", zh: "【2026 最新核验】目前西班牙普通老司机（首本驾照 ≥2 年）的法定酒精上限是多少？" },
      options: [
        { en: "0.5 g/l in blood or 0.25 mg/l in exhaled air.", es: "0,5 g/l en sangre o 0,25 mg/l en aire espirado.", zh: "血液 0.5 g/l 或呼气 0.25 mg/l。" },
        { en: "0.3 g/l in blood or 0.15 mg/l in exhaled air.", es: "0,3 g/l en sangre o 0,15 mg/l en aire espirado.", zh: "血液 0.3 g/l 或呼气 0.15 mg/l（这是新手/职业司机标准！）。" },
        { en: "0.8 g/l in blood or 0.40 mg/l in exhaled air.", es: "0,8 g/l en sangre o 0,40 mg/l en aire espirado.", zh: "血液 0.8 g/l 或呼气 0.40 mg/l。" }
      ],
      answer: 0,
      explanation: "注：此前媒体热议的 0.2 g/l 降限法案已被西班牙国会否决，2026 年现行法定限值仍维持：普通 0.5 g/l（呼气 0.25 mg/l）；新手/职业 0.3 g/l（呼气 0.15 mg/l）；未成年人（<18岁）0.0！",
      keyRule: "酒驾三档：普通 0.5/0.25 ｜ 新手&职业 0.3/0.15 ｜ 未成年 0.0！"
    },
    {
      id: "CH15-02", chapter: 15, source: "official", errorCategory: "number",
      q: { en: "What is the maximum permitted alcohol level for a MINOR (under 18 years old) driving a moped, bicycle, or VMP?", es: "¿Cuál es la tasa máxima de alcohol permitida para un MENOR de 18 años que conduzca un ciclomotor, bicicleta o VMP?", zh: "未满 18 岁的未成年人驾驶轻便摩托、自行车或电动滑板车，允许的酒精上限是多少？" },
      options: [
        { en: "0.0 g/l (absolute zero tolerance).", es: "0,0 g/l (tasa cero absoluta).", zh: "0.0（绝对零容忍）！" },
        { en: "0.15 mg/l in exhaled air.", es: "0,15 mg/l en aire espirado.", zh: "呼气 0.15 mg/l。" },
        { en: "0.25 mg/l in exhaled air.", es: "0,25 mg/l en aire espirado.", zh: "呼气 0.25 mg/l。" }
      ],
      answer: 0,
      explanation: "自 2022 新规起，所有未满 18 岁驾驶者（不论开轻便摩托、A1 摩托、骑单车还是 VMP）全部实行 0.0 绝对零酒精标准！",
      keyRule: "未成年人上路（任何车）= 0.0 绝对零容忍！"
    },
    {
      id: "CH15-03", chapter: 15, source: "official", errorCategory: "rule",
      q: { en: "How does alcohol affect a driver's reaction time, field of vision, and risk perception?", es: "¿Cómo influye el alcohol en el tiempo de reacción, el campo visual y la percepción del riesgo?", zh: "酒精会如何影响驾驶员的反应时间、视野和风险判断？" },
      options: [
        { en: "It INCREASES reaction time (slower), NARROWS the field of vision (tunnel effect), and creates false confidence (underestimates risk).", es: "AUMENTA el tiempo de reacción, REDUCE el campo visual (efecto túnel) y genera falsa seguridad.", zh: "延长反应时间（反应变慢）、收窄视野（隧道效应），并产生盲目自信低估风险！" },
        { en: "It reduces reaction time and widens peripheral vision.", es: "Disminuye el tiempo de reacción y amplía la visión.", zh: "缩短反应时间并扩大视野。" },
        { en: "Drinking coffee or taking a cold shower immediately lowers BAC.", es: "Tomar café o ducharse con agua fría baja al instante la alcoholemia.", zh: "喝浓咖啡或冲冷水澡能立刻降酒精浓度（大错！）。" }
      ],
      answer: 0,
      explanation: "注意英文/西语「increases reaction time」= 反应时间变长 = 反应变慢！另外咖啡、运动、呕吐、冷水澡都不能加快体内酒精代谢，只有时间能降低血液酒精浓度！",
      keyRule: "酒精：反应时间 ↑（变慢）、视野 ↓（隧道效应）、盲目自信；且酒精在饮后 30–90 分钟达峰值！"
    },
    {
      id: "CH15-04", chapter: 15, source: "official", errorCategory: "number",
      q: { en: "To prevent driver fatigue on long journeys, how often is it recommended to take a break?", es: "Para evitar la fatiga en viajes largos, ¿cada cuánto tiempo o distancia se recomienda descansar?", zh: "长途驾驶为防止疲劳，官方建议每开多久或多少公里休息一次？" },
      options: [
        { en: "Every 2 hours or 200 km, resting for 20 to 30 minutes.", es: "Cada 2 horas o cada 200 km, descansando entre 20 y 30 minutos.", zh: "每 2 小时或每 200 公里，休息 20–30 分钟。" },
        { en: "Every 4 hours or 500 km, resting for 5 minutes.", es: "Cada 4 horas o 500 km.", zh: "每 4 小时或 500 公里。" },
        { en: "Only when you start nodding off.", es: "Solo cuando empiece a dormirse.", zh: "困得点头了再休息。" }
      ],
      answer: 0,
      explanation: "黄金疲劳口诀：2 小时 / 200 公里，下车伸展喝水休息 20–30 分钟！",
      keyRule: "防疲劳数字：每 2 小时 / 200 公里，休 20–30 分钟！"
    },
    {
      id: "CH15-05", chapter: 15, source: "official", errorCategory: "rule",
      q: { en: "Which over-the-counter allergy medications (antihistamines) are MOST likely to cause drowsiness while driving?", es: "¿Qué medicamentos contra la alergia (antihistamínicos) producen MAYOR somnolencia al conducir?", zh: "哪一类抗过敏药（抗组胺药 antihistamines）最容易导致驾驶困倦？" },
      options: [
        { en: "First-generation antihistamines.", es: "Los antihistamínicos de primera generación.", zh: "第一代抗组胺药（易引发强烈嗜睡！）。" },
        { en: "Third-generation modern antihistamines.", es: "Los de tercera generación.", zh: "第三代新型抗组胺药。" },
        { en: "Allergy medications never affect driving.", es: "Nunca afectan a la conducción.", zh: "过敏药绝不影响开车。" }
      ],
      answer: 0,
      explanation: "药物高频考点：第一代抗组胺药（1st generation antihistamines）镇静催眠副作用最强；新世代（2nd/3rd gen）嗜睡风险小得多。买药看药盒上有没有「红三角小汽车警告标志」！",
      keyRule: "第一代抗过敏药 = 强嗜睡！看药盒红三角小汽车警示图标。"
    },
    {
      id: "CH15-06", chapter: 15, source: "official", errorCategory: "rule",
      q: { en: "How does using a hands-free phone (manos libres) affect driving safety?", es: "¿Cómo afecta a la seguridad hablar por teléfono con un sistema manos libres?", zh: "虽然法律允许免提（hands-free）通话，但它对驾驶安全有什么影响？" },
      options: [
        { en: "It completely eliminates all distraction.", es: "Elimina por completo las distracciones.", zh: "完全消除分心。" },
        { en: "Although legal, conversations lasting over 1.5 minutes still reduce attention, cause you to miss signs, and impair speed control.", es: "Aunque es legal, mantener conversaciones prolongadas sigue reduciendo la atención y hace pasar por alto señales.", zh: "虽合法但仍会造成认知分心（超过 1.5 分钟注意力大降、漏看路牌），通话应尽量简短！" },
        { en: "Hands-free systems using earphones are allowed.", es: "Se permite usar auriculares conectados al móvil.", zh: "允许戴耳机通话（大错！开车严禁戴任何耳机！）。" }
      ],
      answer: 1,
      explanation: "牢记：开车严禁佩戴耳机/耳塞（auriculares），即使只戴一只也违法！免提蓝牙虽合法，但依然分心，只应用于简短必要通话。",
      keyRule: "开车禁戴任何耳机！免提虽合法但仍分心，应尽量简短。"
    },

    // ==================== CHAPTER 16: Risk Situations & Weather ====================
    {
      id: "CH16-01", chapter: 16, source: "official", errorCategory: "rule",
      q: { en: "When is the road surface MOST slippery during rainfall?", es: "¿En qué momento de la lluvia resulta MÁS deslizante el pavimento?", zh: "下雨天，路面在哪个时刻「最滑、最危险」？" },
      options: [
        { en: "During the FIRST few minutes of rain, when water mixes with dust and oil on the road.", es: "Al caer las primeras gotas, cuando el agua se mezcla con la suciedad y grasa de la calzada.", zh: "刚开始下雨的最初几分钟（雨水与路面油污灰尘混合形成最滑泥浆膜）！" },
        { en: "After two hours of continuous heavy downpour.", es: "Después de dos horas de lluvia intensa.", zh: "持续大雨两小时后。" },
        { en: "Rain only affects dirt roads, not asphalt.", es: "Solo afecta a caminos de tierra.", zh: "只影响土路。" }
      ],
      answer: 0,
      explanation: "初雨几分钟最滑！雨天刹车距离可达干燥路面的 2 倍；冰雪路面可达干燥路面的 10 倍！",
      keyRule: "初雨最滑！雨刹 2 倍、冰刹 10 倍！"
    },
    {
      id: "CH16-02", chapter: 16, source: "official", errorCategory: "rule",
      q: { en: "If your car suffers from 'aquaplaning' (hydroplaning) on a wet road, what should you do?", es: "Si su vehículo sufre el fenómeno del 'aquaplaning' sobre un charco, ¿cómo debe reaccionar?", zh: "雨天高速驶过积水发生「水滑（aquaplaning）」轮胎浮水失控时，应如何操作？" },
      options: [
        { en: "Brake hard immediately and turn the steering wheel sharply.", es: "Frenar a fondo y girar bruscamente el volante.", zh: "立刻猛踩急刹车并猛打方向盘。" },
        { en: "Hold the steering wheel firmly straight and gently lift off the accelerator WITHOUT braking hard.", es: "Sujetar con firmeza el volante sin girar y levantar suavemente el pie del acelerador sin frenar bruscamente.", zh: "紧握方向盘保持直线、轻抬油门自然减速，切勿急刹车或猛打方向！" },
        { en: "Accelerate hard to cut through the water.", es: "Acelerar a fondo para atravesar el agua.", zh: "猛踩油门冲过去。" }
      ],
      answer: 1,
      explanation: "水滑时轮胎与地面之间隔着一层水膜，急刹或猛打方向会在轮胎重新接触地面瞬间导致剧烈甩尾翻车！正确动作：松油门 + 稳住方向盘直行！",
      keyRule: "水滑口诀：松油、稳舵、不急刹！"
    },
    {
      id: "CH16-03", chapter: 16, source: "official", errorCategory: "rule",
      q: { en: "When starting to move on snow or ice, which gear should you use, and on which wheels must snow chains be mounted?", es: "Al iniciar la marcha sobre nieve o hielo, ¿qué marcha conviene usar y en qué ruedas se colocan las cadenas?", zh: "在冰雪路面起步应挂什么挡？防滑链应装在哪些车轮上？" },
      options: [
        { en: "Use the highest possible gear (e.g., 2nd gear) gently, and fit snow chains on the DRIVE wheels (ruedas motrices).", es: "Usar la marcha más larga posible (p. ej. 2.ª) suavemente, y montar las cadenas en las ruedas motrices.", zh: "用尽量高的挡位（如 2 挡）柔和起步防空转；防滑链装在「驱动轮（drive wheels）」上！" },
        { en: "Use 1st gear with full throttle, and fit chains only on the rear wheels.", es: "Usar 1.ª a fondo y cadenas siempre atrás.", zh: "一挡猛踩油门，防滑链永远装后轮。" },
        { en: "Use reverse gear and fit chains on one wheel only.", es: "Poner cadenas en una sola rueda.", zh: "只装一只车轮。" }
      ],
      answer: 0,
      explanation: "冰雪起步用高挡（2 挡）降低扭矩防打滑；防滑链必须装在「驱动轮（ruedas motrices）」上（前驱装前轮、后驱装后轮）。",
      keyRule: "冰雪：高挡柔起步，防滑链装「驱动轮」！"
    },
    {
      id: "CH16-04", chapter: 16, source: "official", errorCategory: "rule",
      q: { en: "When driving in strong crosswinds, at which moment is the danger of being pushed off course GREATEST?", es: "Al circular con fuerte viento lateral, ¿en qué momento es MAYOR el peligro de desplazamiento brusco?", zh: "大侧风天气行驶时，哪个瞬间最容易被突如其来的风力吹偏方向？" },
      options: [
        { en: "When exiting a tunnel or passing a large truck/bus (sudden screen effect).", es: "Al salir de un túnel o al adelantar a un vehículo voluminoso (efecto pantalla).", zh: "驶出隧道瞬间或超越大型卡车/大巴瞬间（屏风效应突然消失）！" },
        { en: "When stopped at a traffic light.", es: "Al detenerse en un semáforo.", zh: "等红灯时。" },
        { en: "When driving inside a covered garage.", es: "Dentro de un garaje.", zh: "在地下车库里。" }
      ],
      answer: 0,
      explanation: "屏风效应（efecto pantalla）：过隧道或并排超大货车时侧风被挡住，一旦驶出遮挡区，猛烈侧风突然袭来！须提前降速、双手紧握方向盘并向迎风侧微调抵消。",
      keyRule: "侧风最险瞬间：出隧道 + 超大货车（屏风效应）！"
    },

    // ==================== CHAPTER 17: Accidents & First Aid (PAS) ====================
    {
      id: "CH17-01", chapter: 17, source: "official", errorCategory: "order",
      q: { en: "When you are the first to arrive at a traffic accident, what is the mandatory PAS sequence of action?", es: "Al llegar en primer lugar a un accidente de tráfico, ¿cuál es el orden correcto de actuación (regla PAS)?", zh: "作为第一目击者到达交通事故现场时，必须严格遵守什么操作顺序（PAS 原则）？" },
      options: [
        { en: "Save the injured first → Alert 112 → Protect the scene.", es: "Socorrer → Avisar → Proteger.", zh: "先救人 → 再报警 → 最后保护现场。" },
        { en: "Protect (yourself, vehicle & scene) → Alert (call 112) → Save (assist the injured).", es: "Proteger (autoprotección y zona) → Avisar (112) → Socorrer a los heridos.", zh: "先保护现场与自身安全（P）→ 再拨打 112 报警（A）→ 最后施救伤员（S）！" },
        { en: "Alert 112 → Leave the scene to avoid congestion.", es: "Avisar y marcharse del lugar.", zh: "打完 112 赶紧离开。" }
      ],
      answer: 1,
      explanation: "急救头号铁律 PAS：1. Proteger（保护：安全停靠、穿反光背心、放 V-16、熄火拉手刹）→ 2. Avisar（拨打欧盟统一急救 112）→ 3. Socorrer（评估并施救）。没保护好现场直接冲上去救人极易引发二次车祸！",
      keyRule: "PAS 顺序绝不能乱：Protect 保护 → Alert 报 112 → Save 救人！"
    },
    {
      id: "CH17-02", chapter: 17, source: "official", errorCategory: "rule",
      q: { en: "An injured motorcyclist lies conscious on the road after a crash. Should you remove their helmet?", es: "Un motorista accidentado yace en la calzada. Como norma general, ¿debe quitarle el casco?", zh: "摩托车事故伤员躺在地上，通常情况下你应该帮他摘掉头盔吗？" },
      options: [
        { en: "Yes, immediately so they can breathe fresh air.", es: "Sí, inmediatamente para que respire mejor.", zh: "应该，立刻摘掉让他透气。" },
        { en: "No, NEVER remove the helmet as a general rule (only if you know the exact two-person technique and the victim is not breathing/vomiting).", es: "No, como norma general NO se debe quitar el casco (riesgo de lesión medular grave).", zh: "绝不摘头盔！贸然摘盔可能导致致命颈椎脊髓损伤！" },
        { en: "Yes, and give them water to calm them down.", es: "Sí, y darle agua para tranquilizarlo.", zh: "摘盔并喂水（双重禁忌！）。" }
      ],
      answer: 1,
      explanation: "伤员护理三大禁忌：① 不随意搬动伤员（除非火灾/二次撞击危及生命）；② 不摘摩托车手头盔；③ 绝不喂水、食物或药物（哪怕伤员喊口渴！）。",
      keyRule: "急救三不原则：不乱搬、不摘盔、不喂水喂药！"
    },
    {
      id: "CH17-03", chapter: 17, source: "official", errorCategory: "number",
      q: { en: "In adult cardiopulmonary resuscitation (CPR / RCP), what is the correct ratio of chest compressions to rescue breaths?", es: "En la reanimación cardiopulmonar (RCP) de un adulto, ¿cuál es la relación correcta entre compresiones torácicas e insuflaciones?", zh: "对成年伤员进行心肺复苏（CPR）时，胸部按压与人工呼吸的正确比例是多少？" },
      options: [
        { en: "15 compressions to 2 breaths.", es: "15 compresiones y 2 insuflaciones.", zh: "15 : 2。" },
        { en: "30 compressions to 2 breaths (at 100–120 compressions/min).", es: "30 compresiones y 2 insuflaciones (a un ritmo de 100–120 por minuto).", zh: "30 次按压 : 2 次人工呼吸（频率 100–120 次/分钟）！" },
        { en: "5 compressions to 1 breath.", es: "5 compresiones y 1 insuflación.", zh: "5 : 1。" }
      ],
      answer: 1,
      explanation: "标准成人 CPR：30 次按压配 2 次人工呼吸，按压深度 5–6 cm，速率 100–120 次/分。",
      keyRule: "成人 CPR 必背数字：30 : 2，速率 100–120 次/分！"
    },
    {
      id: "CH17-04", chapter: 17, source: "official", errorCategory: "rule",
      q: { en: "If an accident victim is UNCONSCIOUS but breathing normally (and no spinal injury prevents careful turning), in what position should you place them?", es: "Si un herido está INCONSCIENTE pero respira con normalidad, ¿en qué posición debe colocarlo?", zh: "如果伤员「失去意识但呼吸正常」，应将其置于什么体位？" },
      options: [
        { en: "Sitting upright against a guardrail.", es: "Sentado apoyado en la barrera.", zh: "扶起来靠着护栏坐着。" },
        { en: "In the lateral recovery position (Posición Lateral de Seguridad - PLS) to prevent choking on their tongue or vomit.", es: "En posición lateral de seguridad (PLS) para evitar asfixia por la lengua o vómitos.", zh: "侧卧安全复苏体位（PLS），防止舌后坠或呕吐物窒息！" },
        { en: "Flat on their stomach.", es: "Boca abajo completamente plano.", zh: "完全俯卧趴着。" }
      ],
      answer: 1,
      explanation: "无意识但有正常呼吸 = 侧卧安全体位（PLS / recovery position）保持气道通畅！同时记住给伤员盖外套保暖（即使夏天也防失温休克）。",
      keyRule: "昏迷但有呼吸 = 侧卧安全体位（PLS）+ 盖衣保暖！"
    },
    {
      id: "CH17-05", chapter: 17, source: "official", errorCategory: "rule",
      q: { en: "What is the 'Golden Hour' (Hora de Oro) in road traffic accident care?", es: "¿Qué es la llamada 'Hora de Oro' en los accidentes de tráfico?", zh: "交通事故救援中的「黄金一小时（Golden Hour）」指什么？" },
      options: [
        { en: "The first 60 minutes after a crash, during which rapid medical intervention drastically reduces mortality.", es: "La primera hora tras el accidente, clave para reducir drásticamente la mortalidad y secuelas graves.", zh: "事故发生后的最初 1 小时，快速正确施救与送医能大幅降低死亡率！" },
        { en: "The rush hour between 8:00 and 9:00 AM.", es: "La hora punta de la mañana.", zh: "早高峰 8–9 点。" },
        { en: "The legal deadline to call your insurance company.", es: "El plazo legal para dar parte al seguro.", zh: "通知保险公司的期限（保险报案期限是 7 天！）。" }
      ],
      answer: 0,
      explanation: "事故后最初 60 分钟是挽救生命的黄金时间；另记住向保险公司提交事故报告（Parte amistoso）的期限是 7 天！",
      keyRule: "黄金一小时 = 事故后首小时救命关键期；保险报案 = 7 天内！"
    },
    {
      id: "CH17-06", chapter: 17, source: "official", errorCategory: "rule",
      q: { en: "How should you control severe external arterial bleeding from a victim's limb?", es: "¿Cómo debe actuar en primer lugar ante una hemorragia externa grave en una extremidad?", zh: "面对伤员四肢严重的外部出血，首选第一步止血措施是什么？" },
      options: [
        { en: "Apply direct, firm pressure over the wound with clean gauze/cloth (and elevate the limb if possible).", es: "Presionar directamente sobre la herida con gasas o un paño limpio y elevar el miembro si es posible.", zh: "用干净纱布/布块直接持续用力按压伤口（条件允许时抬高患肢）！" },
        { en: "Immediately tie a tight tourniquet as the very first step.", es: "Colocar un torniquete como primera medida siempre.", zh: "第一时间直接上止血带（止血带仅作为万不得已的最后手段！）。" },
        { en: "Wash the wound with alcohol and leave it uncovered.", es: "Lavar con alcohol y dejarla al aire.", zh: "用酒精冲洗后晾着。" }
      ],
      answer: 0,
      explanation: "止血步骤：1. 直接按压伤口（绝不揭掉浸血的纱布，直接叠加新的！）+ 抬高患肢；2. 压迫动脉；3. 止血带（torniquete）仅在截肢或生命危急且按压无效时作为最后手段，且须记录绑扎时间不可随意松开！",
      keyRule: "大出血首选「直接加压按压 + 抬高」；止血带是万不得已的最后手段！"
    },

    // ==================== EXTRA HIGH-FREQUENCY MIXED DGT EXAM DRILLS ====================
    {
      id: "MIX-01", chapter: 3, source: "official", errorCategory: "sign", signId: "R-1",
      q: { en: "At an inverted red-and-white triangle Give Way sign (R-1), must you ALWAYS come to a complete stop?", es: "Ante una señal de Ceda el Paso (R-1), ¿es obligatorio detenerse SIEMPRE por completo?", zh: "遇到倒三角形「减速让行（R-1）」标志时，无论有没有车都必须完全停死吗？" },
      options: [
        { en: "No; slow down and stop ONLY if necessary to avoid forcing priority vehicles to brake or swerve.", es: "No; solo debe detenerse si es necesario para no obligar a los vehículos con prioridad a modificar bruscamente su trayectoria o velocidad.", zh: "不需要！减速观察，仅在有优先车辆接近、需要让行时才停稳！" },
        { en: "Yes, identical to a STOP sign.", es: "Sí, exactamente igual que un STOP.", zh: "必须完全停死，和 STOP 一样。" },
        { en: "No, because you have priority.", es: "No, porque usted tiene prioridad.", zh: "不需要，你有优先权。" }
      ],
      answer: 0,
      explanation: "STOP（R-2）无论有无来车都必须完全停稳 0 km/h；Ceda el paso（R-1）倒三角只需让行，视野清晰无来车时可直接减速通过！",
      keyRule: "八角 STOP 必停死；倒三角让行无车可慢行通过！"
    },
    {
      id: "MIX-02", chapter: 3, source: "official", errorCategory: "sign", signId: "P-2",
      q: { en: "What does this warning sign with a black X inside a red triangle (P-2) mean?", es: "¿Qué indica esta señal triangular con un aspa negra en su interior (P-2)?", zh: "红色三角形里画着黑色交叉 X 的标志（P-2）表示什么？" },
      options: [
        { en: "Intersection where you have priority over side roads.", es: "Intersección con prioridad sobre las vías laterales.", zh: "你享有优先权的路口。" },
        { en: "Danger of an intersection where the general rule of right of way to the RIGHT applies.", es: "Peligro por la proximidad de una intersección en la que rige la regla general de prioridad de paso por la derecha.", zh: "前方交叉路口适用「右侧来车优先」一般规则！" },
        { en: "Level crossing ahead.", es: "Paso a nivel próximo.", zh: "前方铁路道口。" }
      ],
      answer: 1,
      explanation: "P-2 黑叉 = 提醒你前方路口无主次之分，必须让「右侧来车（right of way to the right）」！",
      keyRule: "红三角黑 X（P-2）= 右车优先！"
    },
    {
      id: "MIX-03", chapter: 3, source: "official", errorCategory: "sign", signId: "R-101",
      q: { en: "What does a solid red circle with a horizontal white bar (R-101) indicate?", es: "¿Qué indica una señal circular roja con una barra horizontal blanca (R-101)?", zh: "红底中间一道白色横杠的圆形标志（R-101）表示什么？" },
      options: [
        { en: "No entry for all vehicles from this side.", es: "Entrada prohibida a toda clase de vehículos.", zh: "禁止所有车辆从本方向驶入（单向禁入）。" },
        { en: "Road closed in both directions.", es: "Circulación prohibida en ambos sentidos.", zh: "双向禁止通行（那是纯白红圈 R-100！）。" },
        { en: "Mandatory stop for customs inspection.", es: "Parada obligatoria en aduana.", zh: "海关检查站停车。" }
      ],
      answer: 0,
      explanation: "R-101 红底白横杠 = 禁止驶入（通常用于单行道出口端，对面有车驶来）；R-100 纯白红圈 = 双向禁止所有车辆通行。",
      keyRule: "红底白横杠 R-101 = 单向禁止驶入！"
    },
    {
      id: "MIX-04", chapter: 3, source: "official", errorCategory: "sign", signId: "R-407a",
      q: { en: "What does this blue circle with a bicycle symbol (R-407a) indicate?", es: "¿Qué indica esta señal circular azul con una bicicleta (R-407a)?", zh: "蓝色圆形内画自行车图案的标志（R-407a）表示什么？" },
      options: [
        { en: "Bicycles prohibited.", es: "Prohibido el paso a bicicletas.", zh: "禁止自行车通行。" },
        { en: "Path reserved exclusively for bicycles (mandatory for cyclists, prohibited for all other vehicles including mopeds).", es: "Vía reservada para ciclos (obligatoria para ciclistas y prohibida a los demás usuarios).", zh: "自行车专用道（骑手必须走，其他车辆含轻便摩托一律禁入）。" },
        { en: "Recommended route for motorcycles.", es: "Ruta recomendada para motocicletas.", zh: "推荐摩托车路线。" }
      ],
      answer: 1,
      explanation: "蓝圈 = 强制/专用！R-407a 只画了自行车 = 自行车专用道（轻便摩托也不能进！）。",
      keyRule: "R-407a 蓝圈单车 = 仅自行车专用；R-407b 蓝圈轻摩 = 仅轻便摩托专用。"
    },
    {
      id: "MIX-05", chapter: 3, source: "official", errorCategory: "sign", signId: "R-411",
      q: { en: "What does a BLUE circular sign with the number '70' inside (R-411) require?", es: "¿Qué obliga una señal circular AZUL con el número 70 en su interior (R-411)?", zh: "蓝色实心圆圈内写着白色数字「70」（R-411）代表什么强制要求？" },
      options: [
        { en: "Do not exceed 70 km/h.", es: "No superar los 70 km/h.", zh: "不得超过 70 km/h。" },
        { en: "Drive at a MINIMUM speed of at least 70 km/h (unless road/traffic conditions prevent it).", es: "Circular al menos a 70 km/h de velocidad mínima (salvo que las circunstancias lo impidan).", zh: "最低速度不得低于 70 km/h！" },
        { en: "Recommended speed is 70 km/h.", es: "Velocidad aconsejada de 70 km/h.", zh: "建议车速 70（建议车速是蓝色「方形」S-7！）。" }
      ],
      answer: 1,
      explanation: "数字限速三兄弟秒分：① 红圈 70 = 最高限速（禁止超过）；② 蓝圈 70 = 最低强制速度（不得低于）；③ 蓝方 70 = 建议车速（仅供参考）！",
      keyRule: "红圈最高、蓝圈最低、蓝方建议！"
    },
    {
      id: "MIX-06", chapter: 3, source: "official", errorCategory: "sign", signId: "P-19",
      q: { en: "What hazard does this warning sign showing a car with S-shaped tyre marks (P-19) indicate?", es: "¿Qué peligro advierte esta señal triangular de un turismo con huellas sinuosas (P-19)?", zh: "红三角内汽车下方有扭曲打滑车辙的标志（P-19）警告什么危险？" },
      options: [
        { en: "Reduced visibility due to fog.", es: "Visibilidad reducida por niebla.", zh: "雾天能见度降低。" },
        { en: "Slippery road surface for any reason.", es: "Pavimento deslizante por cualquier causa.", zh: "前方路面湿滑（无论何种原因导致附着力下降）。" },
        { en: "Mandatory overtaking zone.", es: "Zona de adelantamiento obligatorio.", zh: "强制超车区。" }
      ],
      answer: 1,
      explanation: "P-19 扭曲轮胎印 = 路面湿滑（pavimento deslizante），须提前柔和减速、加大车距、避免急刹急打方向。",
      keyRule: "车+打滑印 = 路面湿滑 P-19；半车+水平雾线（旧版细碎小点）= 能见度低 P-33！"
    },
    {
      id: "MIX-07", chapter: 3, source: "official", errorCategory: "sign", signId: "P-26",
      q: { en: "What does this warning sign showing rocks falling down a slope (P-26) indicate?", es: "¿Qué advierte esta señal de piedras cayendo de una ladera (P-26)?", zh: "红三角内一侧山坡滚落石块的标志（P-26）表示什么？" },
      options: [
        { en: "Proximity of a section with risk of landslides/falling rocks and possible obstacles on the road.", es: "Proximidad de una zona con desprendimientos frecuentes y posible presencia de obstáculos en la calzada.", zh: "前方易发生山体滑坡/落石，路面可能有石块障碍物！" },
        { en: "Loose gravel projected by tyres.", es: "Proyección de gravilla.", zh: "轮胎飞溅碎石（那是车轮后溅小点的标志 P-28！）。" },
        { en: "Steep uphill slope.", es: "Subida con fuerte pendiente.", zh: "陡上坡。" }
      ],
      answer: 0,
      explanation: "斜坡 + 大石块滚落 = 落石/山体滑坡（P-26），注意观察路面障碍并切勿在此停靠！",
      keyRule: "斜坡滚大石 = 落石滑坡 P-26；半车+水平雾线（旧版细点）= 能见度低 P-33。"
    },
    {
      id: "MIX-08", chapter: 5, source: "official", errorCategory: "rule",
      q: { en: "When a vertical speed limit sign (e.g., 60) is mounted on the SAME post as a danger warning sign (e.g., curve), where does that speed limit end?", es: "Cuando una señal de velocidad máxima está en el mismo poste que una señal de peligro, ¿dónde finaliza esa limitación?", zh: "当圆形限速牌与三角形危险警告牌（如弯道）安装在「同一根杆子」上时，该限速何时解除？" },
      options: [
        { en: "Only when an 'end of speed limit' sign appears.", es: "Solo al encontrar la señal de fin de limitación.", zh: "必须等到看见解除限速牌才结束。" },
        { en: "As soon as the warned danger (e.g., the curve) has passed!", es: "Tan pronto como finalice el peligro advertido.", zh: "只要通过该危险路段（例如出弯），限速即自动解除！" },
        { en: "After exactly 500 metres.", es: "Tras exactamente 500 metros.", zh: "固定 500 米后。" }
      ],
      answer: 1,
      explanation: "超级实用的 DGT 高频细节！单独设立的限速牌需等下一个限速牌或解除牌才失效；但和「三角形危险标志」同杆安装的限速牌，危险一结束就自动解除！",
      keyRule: "限速牌 + 危险三角同杆 = 危险一过限速自动解除！"
    },
    {
      id: "MIX-09", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "On a road where reversing is allowed as a supplementary maneuver for parking, what is the MAXIMUM distance you may reverse?", es: "Como maniobra complementaria de un estacionamiento, ¿cuál es la distancia MÁXIMA permitida marcha atrás?", zh: "作为停车入位的辅助操作，最多允许倒车多少米？" },
      options: [
        { en: "Up to 15 metres, and without invading a road intersection.", es: "Como máximo 15 metros y sin invadir un cruce de vías.", zh: "最多 15 米，且绝不能侵占任何路口！" },
        { en: "Up to 25 metres.", es: "Hasta 25 metros.", zh: "最多 25 米。" },
        { en: "Unlimited as long as hazard lights are on.", es: "Sin límite con luces de emergencia.", zh: "开双闪无限制。" }
      ],
      answer: 0,
      explanation: "停车/临停/汇入车流的辅助倒车：≤15 米 + 不侵占路口。死胡同无路可走时才不受 15 米和路口限制（但仍须取最小必要距离）。",
      keyRule: "辅助倒车两红线：≤15 米 + 不侵占路口！"
    },
    {
      id: "MIX-10", chapter: 9, source: "official", errorCategory: "rule",
      q: { en: "At night, your car breaks down on the hard shoulder of an interurban road. Besides activating the connected V-16 beacon on the roof, which vehicle lights must you turn on?", es: "De noche sufre una avería en el arcén de una carretera interurbana. Además de colocar la baliza V-16, ¿qué luces del vehículo debe dejar encendidas?", zh: "夜间在城外公路路肩抛锚，除了车顶放置联网 V-16 警示灯外，车辆自身必须开启哪些灯？" },
      options: [
        { en: "Position lights (and hazard warning lights if the vehicle has them).", es: "Las luces de posición y, si dispone de ellas, las de emergencia.", zh: "示廓灯（位置灯）+ 双闪危险警示灯！" },
        { en: "High-beam headlights to warn oncoming cars.", es: "Las luces de largo alcance.", zh: "远光灯（严重炫目，禁止！）。" },
        { en: "Turn off all lights completely to save battery.", es: "Apagar todas las luces.", zh: "关掉所有灯省电。" }
      ],
      answer: 0,
      explanation: "夜间城外故障停靠：车顶放联网 V-16 警示灯 + 开启车辆「示廓灯 + 双闪灯」，绝不能开远光灯晃眼来车！",
      keyRule: "夜间城外抛锚：V-16 + 示廓灯 + 双闪！"
    },
    {
      id: "MIX-11", chapter: 7, source: "official", errorCategory: "rule",
      q: { en: "You see an ambulance approaching from behind with its blue flashing lights AND siren activated. What must you do?", es: "Se acerca por detrás una ambulancia en servicio urgente con señales luminosas azules y acústicas. ¿Qué debe hacer?", zh: "后方救护车亮着蓝色警灯并拉响警笛疾驰而来，你应怎么做？" },
      options: [
        { en: "Facilitate its passage by moving to the right (or stopping if needed) to clear an emergency corridor.", es: "Facilitarle el paso apartándose normalmente a la derecha o deteniéndose si fuera necesario.", zh: "主动向右侧避让（必要时停稳）让出救援通道！" },
        { en: "Speed up above the speed limit to stay ahead of it.", es: "Acelerar superando el límite para no estorbar.", zh: "超速加速甩开它。" },
        { en: "Brake suddenly in the middle of the lane.", es: "Frenar bruscamente en mitad del carril.", zh: "在车道正中猛急刹。" }
      ],
      answer: 0,
      explanation: "优先车辆（警车、救护车、消防车、民防车）现已统一采用「蓝色」警示灯（以前救护/消防曾用黄色，现统一蓝灯！）。遇其鸣笛闪灯须第一时间平稳靠右让道。",
      keyRule: "所有优先紧急车辆警灯统一为「蓝色」；普通故障/工程车为「黄色」！"
    },
    {
      id: "MIX-12", chapter: 10, source: "official", errorCategory: "number",
      q: { en: "What is the average reaction time of a healthy, alert driver?", es: "¿Cuál es el tiempo medio de reacción de un conductor en condiciones normales?", zh: "健康清醒状态下，一名普通驾驶员的平均「反应时间（reaction time）」大约是多少？" },
      options: [
        { en: "Between 0.5 and 1 second (average ~0.75 s).", es: "Entre 0,5 y 1 segundo (media de 0,75 segundos).", zh: "0.5 至 1 秒（平均约 0.75 秒）。" },
        { en: "Between 3 and 5 seconds.", es: "Entre 3 y 5 segundos.", zh: "3 至 5 秒。" },
        { en: "Exactly 0.05 seconds.", es: "Exactamente 0,05 segundos.", zh: "0.05 秒。" }
      ],
      answer: 0,
      explanation: "正常反应时间约 0.75 秒（0.5–1 秒）。酒驾、疲劳、药物、分心都会显著「增加（延长）」反应时间，进而拉长反应距离和总停车距离！",
      keyRule: "正常反应时间 ≈ 0.75 秒；总停车距离 = 反应距离 + 刹车距离。"
    },
    {
      id: "MIX-13", chapter: 15, source: "official", errorCategory: "rule",
      q: { en: "During which time periods of the day does driver drowsiness (sleepiness) peak naturally due to circadian rhythms?", es: "¿En qué franjas horarias suele aparecer con más intensidad la somnolencia al volante?", zh: "受人体生物钟影响，一天中哪两个时段开车最容易出现困倦打瞌睡？" },
      options: [
        { en: "Early morning (3:00–5:00 AM) and early afternoon after lunch (2:00–4:00 PM).", es: "De madrugada (3:00 a 5:00 h) y a primera hora de la tarde tras comer (14:00 a 16:00 h).", zh: "凌晨 3:00–5:00 以及午饭后 14:00–16:00！" },
        { en: "Between 9:00 and 11:00 AM only.", es: "Solo entre las 9:00 y las 11:00 h.", zh: "仅上午 9–11 点。" },
        { en: "Only after midnight if it is raining.", es: "Solo después de medianoche si llueve.", zh: "只有半夜下雨才困。" }
      ],
      answer: 0,
      explanation: "人体生理困倦双高峰：凌晨 3–5 点、午后 14–16 点！避免午饭吃太饱或饮酒后立刻长途驾驶。",
      keyRule: "困倦双高峰：凌晨 3–5 点 + 午后 14–16 点！"
    },
    {
      id: "MIX-14", chapter: 1, source: "official", errorCategory: "rule",
      q: { en: "Which vehicles are allowed to use the colour BLUE for their flashing emergency roof beacon?", es: "¿Qué vehículos utilizan la señal luminosa V-1 de color AZUL?", zh: "哪些车辆使用「蓝色」车顶闪光警示灯（V-1）？" },
      options: [
        { en: "All priority emergency vehicles: police, ambulances, fire engines, and civil protection.", es: "Todos los vehículos prioritarios: policía, ambulancias, bomberos y protección civil.", zh: "所有优先紧急车辆：警车、救护车、消防车、民防急救车！" },
        { en: "Only police cars; ambulances and fire engines use yellow.", es: "Solo la policía; ambulancias y bomberos usan amarillo.", zh: "仅警车用蓝灯，救护和消防用黄灯（旧规已淘汰！）。" },
        { en: "Road maintenance trucks and tow trucks.", es: "Grúas y vehículos de obras.", zh: "拖车和工程车（它们用黄色 V-2！）。" }
      ],
      answer: 0,
      explanation: "重要更新！西班牙已将所有优先紧急车辆（警/救/消/民防）统一为蓝色 V-1 警灯；拖车、环卫车、农用慢车、工程车用的是黄色 V-2 警示灯！",
      keyRule: "蓝灯 V-1 = 全部优先急救车（警/救/消）；黄灯 V-2 = 慢车/工程/拖车！"
    },
    {
      id: "MIX-15", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "When overtaking a slow vehicle on a two-way conventional road, when should you return to the right-hand lane?", es: "Al finalizar un adelantamiento en carretera convencional, ¿cuándo debe regresar al carril derecho?", zh: "在普通公路完成超车后，什么时候应当变回右侧原车道？" },
      options: [
        { en: "Gradually, once you can see the entire front of the overtaken vehicle in your interior rear-view mirror.", es: "De forma gradual, cuando vea por el espejo retrovisor interior la parte delantera completa del vehículo adelantado.", zh: "当你在车内中央后视镜中能完整看到被超车辆的车头时，打右灯平稳并回！" },
        { en: "Immediately as soon as your rear bumper clears their front bumper by 1 metre.", es: "Inmediatamente en cuanto supere por 1 metro su parachoques.", zh: "刚超过 1 米立刻猛切回右道。" },
        { en: "Stay in the left lane until the next junction.", es: "Permanecer en el carril izquierdo hasta el siguiente cruce.", zh: "一直留在左道直到下个路口。" }
      ],
      answer: 0,
      explanation: "超车回位黄金法则：车内后视镜完整看到被超车车头 → 打右转向灯 → 平稳逐步回归右侧车道，绝不「切西瓜」逼停被超车！",
      keyRule: "超车回右时机：内后视镜完整看到被超车前脸！"
    }
  ];

  window.DGT_DATA.QUESTIONS.push(...BANK_B);
})();
