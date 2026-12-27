// DGT Permiso B Official-Style Trilingual Question Bank — Part A (Chapters 1–8)
window.DGT_DATA = window.DGT_DATA || {};
window.DGT_DATA.QUESTIONS = window.DGT_DATA.QUESTIONS || [];

(function () {
  const BANK_A = [
    // ==================== CHAPTER 1: Definitions & Vehicles ====================
    {
      id: "CH1-01", chapter: 1, source: "official", errorCategory: "rule",
      q: { en: "According to Spanish traffic regulations, is a moped (ciclomotor ≤50cc) legally classified as a motor vehicle?", es: "Según la normativa española, ¿se considera un ciclomotor (≤50cc) un vehículo de motor?", zh: "根据西班牙交通法规，轻便摩托车（ciclomotor ≤50cc）在法律上属于「机动车（motor vehicle）」吗？" },
      options: [
        { en: "Yes, because it has an internal combustion or electric motor.", es: "Sí, porque dispone de motor.", zh: "属于，因为它有发动机或电机。" },
        { en: "No, legally it is NOT classified as a motor vehicle.", es: "No, legalmente NO se considera vehículo de motor.", zh: "不属于，法律上轻便摩托车不归类为机动车。" },
        { en: "Only if it has three or four wheels.", es: "Solo si tiene tres o cuatro ruedas.", zh: "仅当有三轮或四轮时才算。" }
      ],
      answer: 1,
      explanation: "西班牙 DGT 超级经典陷阱题！虽然轻便摩托车（≤50cc、最高设计时速 45 km/h）带马达，但在法律定义上与电车、残疾人机动轮椅、VMP 一样，都不属于「vehículo de motor（机动车）」！",
      keyRule: "ciclomotor（轻便摩托）、电车、VMP 法律上都不是「机动车（motor vehicle）」。"
    },
    {
      id: "CH1-02", chapter: 1, source: "official", errorCategory: "number",
      q: { en: "What is the maximum design speed permitted for a personal mobility vehicle (VMP, e.g. electric scooter) in Spain?", es: "¿Cuál es la velocidad máxima por diseño permitida para un vehículo de movilidad personal (VMP)?", zh: "在西班牙，电动滑板车等个人移动载具（VMP）的法定最高设计时速范围上限是多少？" },
      options: [
        { en: "25 km/h.", es: "25 km/h.", zh: "25 km/h。" },
        { en: "35 km/h.", es: "35 km/h.", zh: "35 km/h。" },
        { en: "45 km/h.", es: "45 km/h.", zh: "45 km/h。" }
      ],
      answer: 0,
      explanation: "VMP（电动滑板车等）法定设计时速必须在 6 至 25 km/h 之间，仅限单人骑行，严禁上人行道、隧道、高速公路和城际公路。",
      keyRule: "VMP 时速 6–25 km/h；轻便摩托（moped）最高 45 km/h。"
    },
    {
      id: "CH1-03", chapter: 1, source: "official", errorCategory: "number",
      q: { en: "Up to what Maximum Authorised Mass (MAM / MMA) is a trailer classified as a 'light trailer'?", es: "¿Hasta qué Masa Máxima Autorizada (MMA) se considera un remolque ligero?", zh: "最大允许总质量（MMA）不超过多少公斤的挂车被称为「轻型挂车（light trailer）」？" },
      options: [
        { en: "Up to 500 kg.", es: "Hasta 500 kg.", zh: "不超过 500 公斤。" },
        { en: "Up to 750 kg.", es: "Hasta 750 kg.", zh: "不超过 750 公斤。" },
        { en: "Up to 1,500 kg.", es: "Hasta 1.500 kg.", zh: "不超过 1,500 公斤。" }
      ],
      answer: 1,
      explanation: "MMA ≤750 kg 为轻型挂车（O1），挂主车牌照即可，无需独立红牌和独立保险；超过 750 kg 为非轻型挂车（O2），必须挂独立红底黑字牌照并单独投保。",
      keyRule: "轻型挂车 ≤750 kg；超 750 kg 需独立红牌 + 独立保险 + 独立 ITV。"
    },
    {
      id: "CH1-04", chapter: 1, source: "official", errorCategory: "english",
      q: { en: "What is a 'travesía' (through-road) in Spanish traffic law?", es: "¿Qué es una travesía?", zh: "西班牙交规中的「travesía（过境公路）」指的是什么？" },
      options: [
        { en: "A stretch of interurban road that runs through a built-up area.", es: "El tramo de carretera que discurre por poblado.", zh: "穿过城区/城镇的那一段公路。" },
        { en: "A pedestrian-only street in a historic centre.", es: "Una calle peatonal en el casco antiguo.", zh: "老城区的纯步行街。" },
        { en: "A toll motorway connecting two provinces.", es: "Una autopista de peaje entre dos provincias.", zh: "连接两省的收费高速。" }
      ],
      answer: 0,
      explanation: "Travesía 是穿城公路，进入城镇范围后默认最高限速为 50 km/h（即便原本是 90 km/h 的城外公路）。",
      keyRule: "travesía = 穿城公路，默认限速 50 km/h。"
    },
    {
      id: "CH1-05", chapter: 1, source: "official", errorCategory: "rule",
      q: { en: "What is the main difference between an 'autopista' (motorway) and an 'autovía' (dual carriageway)?", es: "¿Cuál es una diferencia clave entre una autopista y una autovía?", zh: "西班牙的 autopista 与 autovía 之间哪项区别是正确的？" },
      options: [
        { en: "Cars have a higher speed limit on an autopista (130 km/h) than on an autovía (120 km/h).", es: "Los turismos tienen un límite de 130 km/h en autopista y 120 km/h en autovía.", zh: "私家车在 autopista 限速 130，在 autovía 限速 120。" },
        { en: "Cyclists over 14 years old may ride on the hard shoulder of an autovía (unless prohibited), whereas bicycles are strictly forbidden on an autopista.", es: "Los ciclistas mayores de 14 años pueden circular por el arcén de una autovía (salvo prohibición), mientras que en autopista están totalmente prohibidos.", zh: "满 14 岁的骑行者在无禁止牌时可沿 autovía 路肩骑行，而 autopista 绝对禁止自行车。" },
        { en: "Reversing is allowed on an autovía but forbidden on an autopista.", es: "La marcha atrás está permitida en autovía pero prohibida en autopista.", zh: "autovía 允许倒车而 autopista 禁止。" }
      ],
      answer: 1,
      explanation: "两者私家车最高限速都是 120 km/h 且均严禁倒车！核心区别之一：Autopista 绝对禁止自行车；Autovía 在无禁止标志时，允许年满 14 岁的自行车骑手仅在路肩骑行。",
      keyRule: "Autopista 绝对禁自行车；Autovía 满 14 岁无禁令可走「路肩」。"
    },
    {
      id: "CH1-06", chapter: 1, source: "official", errorCategory: "rule",
      q: { en: "What is a 'derivado de turismo' (car-derived van)?", es: "¿Qué es un derivado de turismo?", zh: "西班牙驾考常考车型「derivado de turismo」是指什么车？" },
      options: [
        { en: "A car modified exclusively to transport goods, keeping the bodywork of a passenger car with a single row of seats.", es: "Un automóvil destinado a servicios o transporte exclusivo de mercancías, derivado de un turismo con una sola fila de asientos.", zh: "由私家车改装、仅保留单排座椅、专门用于运货的小型厢式货车。" },
        { en: "A luxury sports car with more than 200 horsepower.", es: "Un turismo deportivo de más de 200 caballos.", zh: "马力超过 200 匹的跑车。" },
        { en: "A bus with up to 16 seats.", es: "Un autobús de hasta 16 plazas.", zh: "16 座以下小巴。" }
      ],
      answer: 0,
      explanation: "derivado de turismo（小车改装货车）高速限速为 100 km/h（普通公路 90 km/h），比普通私家车（高速 120）低 20 km/h！",
      keyRule: "derivado de turismo = 专运货的小车版货车，高速限速 100。"
    },
    {
      id: "CH1-07", chapter: 1, source: "official", errorCategory: "rule",
      q: { en: "Is a person pushing a bicycle on foot considered a pedestrian or a driver?", es: "¿Una persona que empuja a pie una bicicleta se considera peatón o conductor?", zh: "推着自行车步行的人，在交规中被视为行人还是驾驶员？" },
      options: [
        { en: "A pedestrian.", es: "Peatón.", zh: "行人（Peatón）。" },
        { en: "A driver of a cycle.", es: "Conductor de un ciclo.", zh: "自行车驾驶员。" },
        { en: "Neither; they must walk in the middle of the lane.", es: "Ninguno de los dos.", zh: "都不是。" }
      ],
      answer: 0,
      explanation: "推行两轮自行车或轻便摩托车的人、以及乘坐轮椅的人，在西班牙交规中均被定义为「行人（Peatón）」。",
      keyRule: "推着自行车/轻便摩托走 = 行人；骑上去 = 驾驶员。"
    },
    {
      id: "CH1-08", chapter: 1, source: "official", errorCategory: "number",
      q: { en: "What is the maximum number of seats (including the driver) that a standard passenger car (turismo) can have?", es: "¿Cuál es el número máximo de plazas (incluido el conductor) que puede tener un turismo?", zh: "普通私家车（turismo）含驾驶员在内最多可以有多少个座位？" },
      options: [
        { en: "5 seats.", es: "5 plazas.", zh: "5 座。" },
        { en: "7 seats.", es: "7 plazas.", zh: "7 座。" },
        { en: "9 seats.", es: "9 plazas.", zh: "9 座。" }
      ],
      answer: 2,
      explanation: "Turismo 与 Permiso B 驾照的最大载客上限一致：最多 9 座（含驾驶员本人，即 1 司机 + 最多 8 乘客）。超过 9 座即属大巴（Autobús）。",
      keyRule: "Permiso B & Turismo 上限 = 9 座（含司机）且 MMA ≤3,500 kg。"
    },

    // ==================== CHAPTER 2: Documentation & Licences ====================
    {
      id: "CH2-01", chapter: 2, source: "official", errorCategory: "number",
      q: { en: "How many points does a brand-new driver receive on their first Spanish driving licence?", es: "¿Con cuántos puntos iniciales cuenta un conductor novel al obtener su primer permiso de conducir?", zh: "刚拿到第一本西班牙驾照的新手司机，初始拥有多少驾照积分？" },
      options: [
        { en: "12 points.", es: "12 puntos.", zh: "12 分。" },
        { en: "8 points.", es: "8 puntos.", zh: "8 分。" },
        { en: "6 points.", es: "6 puntos.", zh: "6 分。" }
      ],
      answer: 1,
      explanation: "西班牙驾照积分进阶：新手初始 8 分 → 连续 2 年无扣分违章升至 12 分 → 再 3 年无扣分升至 14 分 → 再 3 年无扣分达满级 15 分！",
      keyRule: "积分进阶阶梯：8 分 →(2年)→ 12 分 →(3年)→ 14 分 →(3年)→ 15 分。"
    },
    {
      id: "CH2-02", chapter: 2, source: "official", errorCategory: "number",
      q: { en: "With a Class B driving licence, after how many years of holding it may you ride motorcycles up to 125 cc (A1 category) within Spain?", es: "Con el permiso B, ¿tras cuántos años de antigüedad puede conducir motocicletas de hasta 125 cc dentro de España?", zh: "持有 B 类驾照满多少年后，可以在西班牙境内驾驶 125cc 以下摩托车（A1 范围）？" },
      options: [
        { en: "After 1 year.", es: "Después de 1 año.", zh: "满 1 年后。" },
        { en: "After 2 years.", es: "Después de 2 años.", zh: "满 2 年后。" },
        { en: "After 3 years.", es: "Después de 3 años.", zh: "满 3 年后。" }
      ],
      answer: 2,
      explanation: "持有 B 照满 3 年即可在西班牙境内骑行 A1 类摩托车（≤125cc、功率 ≤11 kW）。注意：该互认仅在西班牙境内有效，不能直接去其他国家骑！",
      keyRule: "B 照满 3 年 = 西班牙境内可骑 125cc 摩托。"
    },
    {
      id: "CH2-03", chapter: 2, source: "official", errorCategory: "number",
      q: { en: "When must a brand-new private passenger car undergo its FIRST periodic technical inspection (ITV)?", es: "¿Cuándo debe pasar su PRIMERA inspección técnica periódica (ITV) un turismo particular nuevo?", zh: "一辆全新的私家车，在注册满几年后需要进行「首次」ITV 车辆年检？" },
      options: [
        { en: "At 2 years old.", es: "A los 2 años.", zh: "满 2 年时。" },
        { en: "At 4 years old.", es: "A los 4 años.", zh: "满 4 年时。" },
        { en: "At 5 years old.", es: "A los 5 años.", zh: "满 5 年时。" }
      ],
      answer: 1,
      explanation: "私家车 ITV 周期：0–4 年免检；4–10 年每 2 年一检；满 10 年后每年一检！",
      keyRule: "私家车 ITV 口诀：4 年首检，4–10 年两年一检，10 年后一年一检。"
    },
    {
      id: "CH2-04", chapter: 2, source: "official", errorCategory: "number",
      q: { en: "Where must the green novice L-plate (V-13) be placed on a passenger car?", es: "¿Dónde debe colocarse la placa L (señal V-13) de conductor novel en un turismo?", zh: "私家车的新手绿色 L 牌（V-13）必须贴在车辆的什么位置？" },
      options: [
        { en: "Top left of the rear window, clearly visible from behind.", es: "En la parte posterior izquierda del vehículo, en sitio visible.", zh: "车尾左侧（后风挡左上角），确保后方清晰可见。" },
        { en: "Top right of the front windscreen.", es: "En la parte superior derecha del parabrisas delantero.", zh: "前风挡右上角（那是 ITV 贴纸的位置！）。" },
        { en: "On both front and rear bumpers.", es: "En ambos parachoques delantero y trasero.", zh: "前后保险杠各贴一张。" }
      ],
      answer: 0,
      explanation: "别和 ITV 贴纸混了！L 牌（V-13）贴在「后风挡左侧」，ITV 贴纸贴在「前风挡右上角」，环保贴纸贴在「前风挡右下角」。",
      keyRule: "L 牌贴后左，ITV 贴前右上，环保贴贴前右下！"
    },
    {
      id: "CH2-05", chapter: 2, source: "official", errorCategory: "number",
      q: { en: "How often must a Class B driving licence be renewed for drivers under 65 years old?", es: "¿Cada cuántos años debe renovarse el permiso de la clase B hasta los 65 años de edad?", zh: "65 岁以下驾驶员的 B 类驾照每多少年需要换证续期一次？" },
      options: [
        { en: "Every 5 years.", es: "Cada 5 años.", zh: "每 5 年一次。" },
        { en: "Every 10 years (and every 5 years from age 65 onwards).", es: "Cada 10 años (y cada 5 años a partir de los 65 años).", zh: "每 10 年一次（满 65 岁后改为每 5 年一次）。" },
        { en: "Every 15 years.", es: "Cada 15 años.", zh: "每 15 年一次。" }
      ],
      answer: 1,
      explanation: "65 岁之前 B 照每 10 年续期一次；年满 65 岁以后每 5 年续期一次。",
      keyRule: "B 照有效期：<65 岁每 10 年，≥65 岁每 5 年。"
    },
    {
      id: "CH2-06", chapter: 2, source: "official", errorCategory: "number",
      q: { en: "How many points are deducted for holding and using a mobile phone by hand while driving?", es: "¿Cuántos puntos se pierden por conducir sujetando con la mano un teléfono móvil?", zh: "开车时「手持」手机操作，会被扣几分驾照积分？" },
      options: [
        { en: "3 points.", es: "3 puntos.", zh: "扣 3 分。" },
        { en: "4 points.", es: "4 puntos.", zh: "扣 4 分。" },
        { en: "6 points.", es: "6 puntos.", zh: "扣 6 分。" }
      ],
      answer: 2,
      explanation: "2022 交通法改革后，开车手持手机（哪怕等红灯时拿在手里！）从扣 3 分直接升级为「扣 6 分 + 200 欧元罚款」！不系安全带扣 4 分，扔烟头引发火灾隐患扣 6 分。",
      keyRule: "扣 6 分重罪：手持手机、严重酒驾/毒驾、逆行、扔烟头、危险超自行车；不系安全带/闯红灯/不让行 = 扣 4 分。"
    },
    {
      id: "CH2-07", chapter: 2, source: "official", errorCategory: "rule",
      q: { en: "If a car's ITV inspection result is 'Unfavourable' (Desfavorable), what may the driver do with the vehicle?", es: "Si el resultado de la ITV es 'Desfavorable', ¿qué puede hacer el titular con el vehículo?", zh: "如果车辆 ITV 年检结果为「不合格（Desfavorable）」，可以如何驾驶该车？" },
      options: [
        { en: "Drive normally for 2 months while booking repairs.", es: "Circular normalmente durante 2 meses.", zh: "可正常上路开 2 个月再去修。" },
        { en: "Drive it ONLY to the repair workshop and back to the ITV station for re-inspection (within 2 months).", es: "Circular únicamente para llevarlo al taller y volver a la estación ITV en un plazo máximo de 2 meses.", zh: "仅允许开去修理厂及返回年检站复检（2 个月内）。" },
        { en: "It cannot move on its own wheels and must be towed by a crane.", es: "Solo puede trasladarse en grúa.", zh: "严禁自驾，必须叫拖车（那是 Negativa 极危不合格的规定！）。" }
      ],
      answer: 1,
      explanation: "区分两种不合格：① Desfavorable（严重缺陷）= 只能自己开去修车厂和回 ITV 复检；② Negativa（极度危险缺陷）= 禁止自驾，必须用拖车（grúa）运走！",
      keyRule: "ITV Desfavorable = 仅能开去修车/复检；Negativa = 必须拖车运走！"
    },
    {
      id: "CH2-08", chapter: 2, source: "official", errorCategory: "rule",
      q: { en: "Which three physical or digital (miDGT app) documents must you carry when driving a car?", es: "¿Qué documentos es obligatorio llevar al conducir un turismo?", zh: "驾驶私家车上路时，必须随身携带哪三份核心证件（支持官方 miDGT App 电子版）？" },
      options: [
        { en: "Driving licence, vehicle registration certificate (Permiso de circulación), and ITV technical card (Tarjeta ITV).", es: "Permiso de conducción, permiso de circulación y tarjeta de inspección técnica (ITV).", zh: "驾驶证、车辆行驶证（登记证）和 ITV 技术卡。" },
        { en: "Only the driving licence and paper insurance receipt.", es: "Solo el permiso de conducir y el recibo del seguro.", zh: "只需驾驶证和纸质保险收据。" },
        { en: "Purchase invoice, driving licence, and passport.", es: "Factura de compra, permiso y pasaporte.", zh: "购车发票、驾照和护照。" }
      ],
      answer: 0,
      explanation: "必须携带「驾照 + 行驶证 + ITV 技术卡」（纸质原件、公证复印件或官方 miDGT App）。保险虽必须有效购买，但交警可联网核查，不再强制随车携带纸质保单。",
      keyRule: "随车三证：驾照 + 行驶证 + ITV 卡（保险必须买但可不带纸质单）。"
    },
    {
      id: "CH2-09", chapter: 2, source: "official", errorCategory: "number",
      q: { en: "With a Class B licence, you drive a car with a MAM of 3,500 kg. Can you tow a light trailer of 750 kg (total 4,250 kg)?", es: "Con el permiso B, conduce un turismo de 3.500 kg de MMA. ¿Puede arrastrar un remolque ligero de 750 kg (conjunto de 4.250 kg)?", zh: "持 B 照驾驶一辆 MMA 3,500 kg 的汽车，还能再拖一个 750 kg 的轻型挂车（总重 4,250 kg）吗？" },
      options: [
        { en: "Yes, because a light trailer (≤750 kg) is always permitted with a B licence even if the combination reaches 4,250 kg.", es: "Sí, porque con el permiso B siempre se puede acoplar un remolque ligero (≤750 kg) aunque el conjunto llegue a 4.250 kg.", zh: "可以！B 照永远允许拖 ≤750 kg 轻型挂车，哪怕总重达到 4,250 kg。" },
        { en: "No, the total combination can never exceed 3,500 kg with a B licence.", es: "No, el conjunto nunca puede superar los 3.500 kg.", zh: "不可以，总重绝不能超 3,500 kg。" },
        { en: "Only on urban roads.", es: "Solo en vías urbanas.", zh: "仅限城区道路。" }
      ],
      answer: 0,
      explanation: "超级易错数字题！持 B 照拖「≤750 kg 轻型挂车」时，总重最高可达 3,500 + 750 = 4,250 kg！如果拖的是「>750 kg 非轻型挂车」，才要求车+挂总重 ≤3,500 kg（超 3,500 到 4,250 需考 B96）。",
      keyRule: "B 照拖 ≤750kg 轻挂车总重可达 4,250kg；拖 >750kg 重挂车总重须 ≤3,500kg。"
    },
    {
      id: "CH2-10", chapter: 2, source: "official", errorCategory: "number",
      q: { en: "How many points are deducted for not wearing a seatbelt or failing to properly secure a child in a CRS?", es: "¿Cuántos puntos conlleva no utilizar el cinturón de seguridad o un sistema de retención infantil?", zh: "未系安全带或未按规定使用儿童安全座椅，扣几分？" },
      options: [
        { en: "2 points.", es: "2 puntos.", zh: "2 分。" },
        { en: "4 points.", es: "4 puntos.", zh: "4 分。" },
        { en: "6 points.", es: "6 puntos.", zh: "6 分。" }
      ],
      answer: 1,
      explanation: "2022 改革后，不系安全带、不戴头盔、不用儿童座椅均由 3 分提高至「扣 4 分」！（同样扣 4 分的还有闯红灯、无视 STOP 牌、无视交警手势）。",
      keyRule: "不系安全带 / 闯红灯 / 不停 STOP = 扣 4 分；手持手机 = 扣 6 分。"
    },

    // ==================== CHAPTER 3: Traffic Signaling ====================
    {
      id: "CH3-01", chapter: 3, source: "official", errorCategory: "order",
      q: { en: "What is the correct order of priority among traffic signals, from highest to lowest?", es: "¿Cuál es el orden correcto de prioridad entre las señales de circulación, de mayor a menor?", zh: "西班牙交通信号的法定优先级（从最高到最低）正确顺序是？" },
      options: [
        { en: "Traffic lights → Police officers → Vertical signs → Temporary roadworks signs → Road markings.", es: "Semáforos → Agentes → Verticales → Circunstanciales → Marcas viales.", zh: "红绿灯 → 交警 → 垂直路牌 → 施工牌 → 标线。" },
        { en: "Police officers → Temporary/roadworks signals → Traffic lights → Vertical signs → Road markings.", es: "Agentes → Circunstanciales/obras → Semáforos → Señales verticales → Marcas viales.", zh: "交警 → 临时/施工信号 → 红绿灯 → 垂直路牌 → 地面标线。" },
        { en: "Vertical signs → Police officers → Traffic lights → Road markings → Temporary signals.", es: "Señales verticales → Agentes → Semáforos → Marcas viales → Circunstanciales.", zh: "垂直路牌 → 交警 → 红绿灯 → 标线 → 施工牌。" }
      ],
      answer: 1,
      explanation: "必考铁律顺序：1 交警手势 > 2 临时/施工信号（黄底/锥桶）> 3 交通信号灯 > 4 垂直路牌 > 5 地面标线。若两块同级路牌矛盾（例如限速 50 和限速 70），按「更严格」的执行（50）！",
      keyRule: "信号优先级：警 > 临 > 灯 > 牌 > 线；同级冲突从严！"
    },
    {
      id: "CH3-02", chapter: 3, source: "official", errorCategory: "sign", signId: "R-2",
      q: { en: "At a STOP sign (R-2), if you have no visibility from the stop line, what must you do?", es: "Ante una señal de STOP (R-2), si desde la línea de detención no tiene visibilidad suficiente, ¿qué debe hacer?", zh: "遇到八角形 STOP 标志，如果在停止线处看不到横向来车视线，应该怎么做？" },
      options: [
        { en: "Skip the stop line and stop only once where you can see.", es: "No detenerse en la línea y parar solo donde tenga visibilidad.", zh: "跳过停止线，直接开到看得见的地方停一次。" },
        { en: "Stop completely at the stop line first, then creep forward slowly and stop a second time where you have visibility.", es: "Detenerse obligatoriamente en la línea de detención y volver a detenerse en el lugar donde exista visibilidad (doble stop).", zh: "必须先在停止线完全停稳，再缓慢前移到有视线处做「二次停车（doble stop）」。" },
        { en: "Sound the horn and cross slowly.", es: "Tocar el claxon y cruzar despacio.", zh: "按喇叭缓慢通过。" }
      ],
      answer: 1,
      explanation: "DGT 理论与路考双必考！「双停（Doble STOP）」：停止线前必须第一次完全停稳（0 km/h），若无视线再缓慢挪到可见处做第二次停车让行！",
      keyRule: "STOP 无视线 = 必须做「二次停车（Doble STOP）」。"
    },
    {
      id: "CH3-03", chapter: 3, source: "official", errorCategory: "sign", signId: "R-5",
      q: { en: "What does this circular sign (R-5) with a red arrow pointing in your direction mean at a narrow passage?", es: "¿Qué indica esta señal circular (R-5) con la flecha roja en su sentido en un estrechamiento?", zh: "在窄路入口看到这个圆形标志（R-5，己方箭头为红色），表示什么？" },
      options: [
        { en: "You have priority over oncoming vehicles.", es: "Tiene prioridad respecto al sentido contrario.", zh: "你比对向来车享有优先权。" },
        { en: "Prohibition of entry to the narrow passage if you would force oncoming vehicles to stop (oncoming traffic has priority).", es: "Prohibición de entrada en el paso estrecho si obliga a detenerse a los vehículos que circulan en sentido contrario.", zh: "对向来车享有优先权，你必须让行（禁止驶入迫使对方停车）。" },
        { en: "Two-way traffic ends ahead.", es: "Fin de doble sentido.", zh: "双向通行结束。" }
      ],
      answer: 1,
      explanation: "红圈 R-5 = 禁令标志，西班牙右行制下右侧向上红箭头 = 你的方向（你让对向），左侧向下黑箭头 = 对向优先！对比蓝方 R-6（右侧白箭头）= 你有优先权！",
      keyRule: "窄路标志：红圈 R-5 你让对方；蓝方 R-6 对方让你（注意 S-6 是隧道结束！）。"
    },
    {
      id: "CH3-04", chapter: 3, source: "official", errorCategory: "sign", signId: "R-6",
      q: { en: "What does this blue square sign (R-6) at the entrance of a narrow bridge mean?", es: "¿Qué indica esta señal cuadrada azul (R-6) a la entrada de un puente estrecho?", zh: "窄桥入口处的这个蓝色方形标志（R-6）表示什么？" },
      options: [
        { en: "You must give way to oncoming vehicles.", es: "Debe ceder el paso a los vehículos que vienen de frente.", zh: "你必须给对向来车让行。" },
        { en: "You have priority over oncoming vehicles in the narrow section.", es: "Tiene prioridad sobre los vehículos que circulen en sentido contrario.", zh: "你在窄路路段比对向来车拥有优先权。" },
        { en: "One-way bridge ahead.", es: "Puente de sentido único.", zh: "前方单行桥。" }
      ],
      answer: 1,
      explanation: "蓝色方形 R-6 + 右侧己方白色粗箭头 = 指示你拥有优先通行权（对向路口摆的是红圈 R-5 让行牌；注意 S-6 是「隧道结束」标志！）。",
      keyRule: "R-6 蓝方右侧白箭 = 我方优先！"
    },
    {
      id: "CH3-05", chapter: 3, source: "official", errorCategory: "sign", signId: "R-307",
      q: { en: "What does this round sign with a blue background and a RED X (R-307) prohibit?", es: "¿Qué prohíbe esta señal redonda de fondo azul con un aspa roja (R-307)?", zh: "蓝底红边且画有「红叉 X」的圆形标志（R-307）禁止什么？" },
      options: [
        { en: "Only parking (stopping <2 min is allowed).", es: "Solo estacionar.", zh: "只禁止长停（允许临停）。" },
        { en: "Both stopping and parking.", es: "Tanto la parada como el estacionamiento.", zh: "禁止临停，也禁止长停。" },
        { en: "Overtaking and U-turns.", es: "Adelantar y cambiar de sentido.", zh: "禁止超车和掉头。" }
      ],
      answer: 1,
      explanation: "一根红斜杠（R-308）= 只禁长停（可临停）；两根红线组成叉 X（R-307）= 临停、长停统统禁止！",
      keyRule: "R-308 单斜杠禁长停；R-307 红叉 X 临停长停全禁。"
    },
    {
      id: "CH3-06", chapter: 3, source: "official", errorCategory: "sign", signId: "R-308",
      q: { en: "Next to this sign (R-308, blue circle with ONE red diagonal bar), can you stop for 1 minute to drop off a passenger without leaving the car?", es: "En el lado de la calzada con esta señal (R-308, una sola barra roja), ¿puede parar 1 minuto sin abandonar el vehículo?", zh: "在这个「单红斜杠」标志（R-308）一侧，能否不下车临停 1 分钟让乘客下车？" },
      options: [
        { en: "Yes, because R-308 prohibits parking, not stopping.", es: "Sí, porque R-308 prohíbe estacionar, pero permite parar.", zh: "可以！单红斜杠只禁长停，允许 <2 分钟且人不离车的临停。" },
        { en: "No, neither stopping nor parking is allowed.", es: "No, prohíbe parar y estacionar.", zh: "不可以，临停长停都禁。" },
        { en: "Only at night.", es: "Solo de noche.", zh: "仅限夜间。" }
      ],
      answer: 0,
      explanation: "R-308 仅禁止长停（Estacionamiento），允许合规临停（Parada：<2 分钟、司机不离车、不阻碍交通）。",
      keyRule: "单斜杠 R-308 = 禁长停，可临停！"
    },
    {
      id: "CH3-07", chapter: 3, source: "official", errorCategory: "sign", signId: "R-100",
      q: { en: "What does a white circular sign with a red border and NO symbol inside (R-100) mean?", es: "¿Qué significa una señal circular blanca con borde rojo sin ningún símbolo en su interior (R-100)?", zh: "白底红圈、内部完全空白的标志（R-100）表示什么？" },
      options: [
        { en: "End of all previous prohibitions.", es: "Fin de todas las prohibiciones anteriores.", zh: "解除之前所有禁令。" },
        { en: "Circulation prohibited to all vehicles in both directions.", es: "Circulación prohibida a toda clase de vehículos en ambos sentidos.", zh: "禁止所有类型车辆双向通行。" },
        { en: "No entry only in your direction.", es: "Entrada prohibida solo en su sentido.", zh: "仅单向禁止驶入。" }
      ],
      answer: 1,
      explanation: "纯白底红圈（R-100）= 禁止所有车辆双向通行！红底白横杠（R-101）= 单向禁止驶入；白底黑斜纹（R-500）才是解除禁令。",
      keyRule: "纯白红圈 R-100 = 双向全禁；红底白杠 R-101 = 单向禁入。"
    },
    {
      id: "CH3-08", chapter: 3, source: "official", errorCategory: "sign", signId: "S-28",
      q: { en: "Upon entering a play & living street (Zona de estancia y juego) marked with sign S-28, what are the key rules under RD 465/2025?", es: "Al entrar en una zona de estancia y juego señalizada con la señal S-28 (RD 465/2025), ¿qué normas rigen?", zh: "驶入竖有 S-28 休闲与游戏区标志（原住宅街）的区域后，按 2025 新规必须遵守什么规则？" },
      options: [
        { en: "Max speed 30 km/h and vehicles have priority over pedestrians.", es: "Velocidad máxima 30 km/h y prioridad para los vehículos.", zh: "最高 30 km/h，车辆优先。" },
        { en: "Max speed 10 km/h, pedestrians have priority across the whole street, children may play, and parking is only in marked bays.", es: "Velocidad máxima 10 km/h, prioridad peatonal en toda la vía, juegos permitidos y estacionamiento solo en lugares designados.", zh: "最高 10 km/h、全路面行人优先、允许儿童玩耍、仅能在划定车位停车。" },
        { en: "Motor vehicles are completely banned.", es: "Está prohibida la entrada de vehículos de motor.", zh: "完全禁止机动车驶入。" }
      ],
      answer: 1,
      explanation: "RD 465/2025 新规：S-28 已更名为 Zona de estancia y juego，最高限速由旧规 20 下调至 10 km/h（原 20 km/h 归新标志 S-47 共存区）！四大必考点：最高 10 km/h + 行人优先 + 允许游戏玩耍 + 只能停在指定车位。",
      keyRule: "S-28 休闲游戏区（2025新规）：10 km/h + 行人优先 + 仅指定位停车（S-47 为 20 km/h）。"
    },
    {
      id: "CH3-09", chapter: 3, source: "official", errorCategory: "rule",
      q: { en: "What does a police officer raising one arm vertically mean?", es: "¿Qué ordena un agente de tráfico que levanta un brazo verticalmente?", zh: "交警垂直高举一只手臂，命令哪些车辆必须停车？" },
      options: [
        { en: "Only vehicles approaching from the front must stop.", es: "Solo deben detenerse los vehículos que se acercan de frente.", zh: "仅正面驶来的车须停。" },
        { en: "ALL road users approaching the officer from ANY direction must stop (unless already inside the intersection).", es: "Obliga a detenerse a todos los usuarios de la vía que se acerquen al agente desde cualquier dirección.", zh: "从任何方向接近交警的所有道路使用者都必须停车！" },
        { en: "Slow down and proceed carefully.", es: "Disminuir la velocidad y continuar.", zh: "减速慢行即可。" }
      ],
      answer: 1,
      explanation: "交警单臂垂直高举 = 所有方向来车全部停车（除非已经来不及安全停稳）；交警双臂水平伸开 = 仅拦截与手臂垂直方向（前后方向）来车；手臂上下摆动 = 提示该侧来车减速！",
      keyRule: "交警手势：单臂竖举 = 全方向停；双臂平伸 = 拦前后放左右；上下摆臂 = 减速。"
    },
    {
      id: "CH3-10", chapter: 3, source: "official", errorCategory: "rule",
      q: { en: "What does a continuous (solid) white line next to a broken white line in the centre of a roadway mean?", es: "¿Qué significa una marca longitudinal continua adosada a otra discontinua en el centro de la calzada?", zh: "道路中央并排画着一条白色实线和一条白色虚线，该如何遵守？" },
      options: [
        { en: "You must obey the line closest to your lane (you may cross if the broken line is on your side).", es: "Debe tener en cuenta únicamente la línea situada en el lado por el que circula.", zh: "仅看靠近你这一侧的线（虚线在你这边即可越线超车，实线在你这边禁止越线）。" },
        { en: "Neither side may cross the lines.", es: "Ningún sentido puede franquearlas.", zh: "两边都不能越线。" },
        { en: "It marks a reversible lane.", es: "Delimita un carril reversible.", zh: "表示可逆车道（可逆车道是双虚线！）。" }
      ],
      answer: 0,
      explanation: "并排实虚线看靠近自己车道的一侧；超车完成后即使实线在你这边，也必须越回自己原本的车道！双虚线（líneas dobles discontinuas）才是可逆车道。",
      keyRule: "实虚并排看己侧；双虚线 = 可逆车道（必开近光）。"
    },
    {
      id: "CH3-11", chapter: 3, source: "official", errorCategory: "rule",
      q: { en: "What does a flashing yellow (amber) traffic light mean?", es: "¿Qué indica una luz amarilla intermitente en un semáforo?", zh: "交通信号灯呈现「黄色闪烁（flashing yellow）」时，驾驶员应怎么做？" },
      options: [
        { en: "Mandatory stop, same as a red light.", es: "Detención obligatoria igual que la luz roja.", zh: "必须停车，等同红灯。" },
        { en: "Proceed with extreme caution and yield if required by signs or general priority rules (does not exempt from giving way).", es: "Extremar la precaución y, en su caso, ceder el paso (no exime de cumplir otras señales o la prioridad general).", zh: "高度谨慎通过，按路牌或右车优先原则让行（不免除让行义务）。" },
        { en: "You have absolute priority over pedestrians.", es: "Tiene prioridad absoluta sobre peatones.", zh: "享有绝对优先权。" }
      ],
      answer: 1,
      explanation: "常亮黄灯 = 与红灯一样必须停（除非已来不及安全停稳）；闪烁黄灯 = 警示减速观察，并遵守下方路牌/斑马线行人优先/右车优先规则！",
      keyRule: "黄灯常亮 = 视同红灯停车；黄灯闪烁 = 警惕慢行并按规则让行。"
    },
    {
      id: "CH3-12", chapter: 3, source: "official", errorCategory: "sign", signId: "P-7",
      q: { en: "What does this red triangle sign showing a fence/gate (P-7) warn of?", es: "¿Qué peligro advierte esta señal triangular con una valla (P-7)?", zh: "这个红色三角形内画有栅栏图案的标志（P-7）警告什么？" },
      options: [
        { en: "Level crossing WITH barriers.", es: "Paso a nivel CON barreras.", zh: "前方有栏杆的铁路道口。" },
        { en: "Level crossing WITHOUT barriers.", es: "Paso a nivel SIN barreras.", zh: "无栏杆的铁路道口。" },
        { en: "Wild animals crossing.", es: "Paso de animales en libertad.", zh: "野生动物穿行。" }
      ],
      answer: 0,
      explanation: "画着栏杆栅栏 = WITH barriers（有栏杆）！画现代列车（旧版蒸汽火车头，P-8）或红白大 X（P-11）才是 WITHOUT barriers（无栏杆）！",
      keyRule: "看图识道口：栅栏 = 有栏杆；火车头/红大 X = 无栏杆。"
    },

    // ==================== CHAPTER 4: Use of Roads ====================
    {
      id: "CH4-01", chapter: 4, source: "official", errorCategory: "rule",
      q: { en: "On an interurban motorway with 3 lanes in your direction, which lane must you normally drive in?", es: "En una autopista fuera de poblado con 3 carriles para su sentido, ¿por qué carril debe circular normalmente?", zh: "在城外同向 3 车道的高速公路上，正常行驶时应走哪条车道？" },
      options: [
        { en: "The middle lane, leaving the right for trucks.", es: "El carril central, dejando el derecho para camiones.", zh: "中间车道，右车道留给卡车。" },
        { en: "The far right-hand lane, using the others only when circumstances of traffic or overtaking advise it.", es: "El carril situado más a la derecha, pudiendo utilizar el resto cuando las circunstancias del tráfico o de la vía lo aconsejen.", zh: "最右侧车道，仅在超车或路况需要时才使用其余车道。" },
        { en: "Any lane that best suits your destination.", es: "El que mejor convenga a su destino.", zh: "按目的地任选（那是「城区」划有标线的多车道规则！）。" }
      ],
      answer: 1,
      explanation: "经典对比！城外多车道（高速/普通路）= 永远尽量靠「最右侧车道」行驶；只有「城区内（dentro de poblado）」有标线的多车道才允许选择「最方便前往目的地的车道（the lane that best suits your destination）」！",
      keyRule: "城外永远走最右；城区多车道可选最顺路车道！"
    },
    {
      id: "CH4-02", chapter: 4, source: "official", errorCategory: "rule",
      q: { en: "On a 3-lane motorway outside built-up areas, may a car towing a trailer longer than 7 metres (or a truck >3,500 kg) use the third (leftmost) lane?", es: "En una autopista de 3 carriles por sentido fuera de poblado, ¿puede un turismo con remolque de más de 7 metros de longitud usar el tercer carril?", zh: "在城外同向 3 车道的高速上，总长超过 7 米的带拖车车辆（或 >3500kg 货车）能否使用最左侧第 3 车道？" },
      options: [
        { en: "No, they may only use the right-hand lane and, when necessary, the immediate adjacent (second) lane.", es: "No, solo pueden circular por el carril derecho y, cuando sea necesario, por el inmediato (segundo).", zh: "不可以！只能走最右道和紧邻的第 2 车道，禁止进入第 3 车道。" },
        { en: "Yes, when overtaking.", es: "Sí, para adelantar.", zh: "超车时可以。" },
        { en: "Yes, if travelling at 100 km/h.", es: "Sí, si circula a 100 km/h.", zh: "开到 100 时可以。" }
      ],
      answer: 0,
      explanation: "大货车（>3,500 kg）和总长 >7 米的拖挂组合车，在同向 ≥3 车道公路上「严禁使用第 3 车道（最左道）」，最多只能用最右道 + 紧邻的第 2 道！",
      keyRule: "货车 >3.5吨 或 组合车长 >7米：最多用到第 2 车道，禁入第 3 车道！"
    },
    {
      id: "CH4-03", chapter: 4, source: "official", errorCategory: "rule",
      q: { en: "Which vehicles are obliged to drive on the right-hand hard shoulder (arcén) if it is passable and sufficient?", es: "¿Qué vehículos están obligados a circular por el arcén derecho si es transitable y suficiente?", zh: "如果城外公路右侧路肩宽敞且可通行，哪些车辆「必须」走右侧路肩？" },
      options: [
        { en: "Mopeds, bicycles, animal-drawn vehicles, special vehicles ≤3,500 kg, and vehicles for people with reduced mobility.", es: "Ciclomotores, ciclos, vehículos de tracción animal, vehículos especiales ≤3.500 kg y vehículos para personas de movilidad reducida.", zh: "轻便摩托车、自行车、畜力车、≤3500kg 特种车及残障代步车。" },
        { en: "All motorcycles under 125 cc.", es: "Todas las motocicletas de hasta 125 cc.", zh: "所有 125cc 以下摩托车。" },
        { en: "Cars towing a light trailer.", es: "Turismos con remolque ligero.", zh: "拖挂轻型拖车的私家车。" }
      ],
      answer: 0,
      explanation: "125cc 是摩托车（走车行道，不走路肩！）；必须走可通行路肩的是「慢速/非机动车」：自行车、轻便摩托（≤50cc）、畜力车、≤3500kg 农用/特种车，以及故障异常慢速车！",
      keyRule: "路肩必走名单：单车、轻便摩托、畜力车、≤3.5t特种车、残障车（不含125cc摩托！）。"
    },
    {
      id: "CH4-04", chapter: 4, source: "official", errorCategory: "rule",
      q: { en: "On a reversible lane (carril reversible) marked by double broken lines on both sides, what lighting and speed rules apply?", es: "En un carril reversible delimitado por marcas dobles discontinuas, ¿qué normas de alumbrado y velocidad se aplican?", zh: "在两侧画有双虚线的「可逆车道（reversible lane）」行驶时，灯光和限速怎么规定？" },
      options: [
        { en: "Dipped headlights are mandatory day and night; speed is the generic limit of the road (unless signed otherwise).", es: "Luz de cruce obligatoria de día y de noche; la velocidad será la genérica de la vía.", zh: "白天黑夜强制开近光灯；限速按该道路常规限速（除非另有标牌）。" },
        { en: "Dipped headlights only at night; speed strictly 60–80 km/h.", es: "Luz de cruce solo de noche; velocidad siempre entre 60 y 80 km/h.", zh: "仅夜间开近光，限速 60–80。" },
        { en: "Hazard lights must stay on continuously.", es: "Debe llevar encendidas las luces de emergencia.", zh: "全程开双闪。" }
      ],
      answer: 0,
      explanation: "精细区分三大特殊车道的限速：附加车道 & 反方向车道 = 固定 60–80 km/h；可逆车道（Reversible lane）= 遵循所在道路的常规限速（例如城区 50）！但三者共同点都是「白天黑夜强制开近光灯」。",
      keyRule: "可逆车道：双虚线 + 必开近光 + 常规限速（60–80 仅限附加/反方向车道！）。"
    },
    {
      id: "CH4-05", chapter: 4, source: "official", errorCategory: "rule",
      q: { en: "When entering a motorway via an acceleration lane, who has priority and what should you do if you cannot merge immediately?", es: "Al incorporarse a una autopista por un carril de aceleración, ¿quién tiene preferencia y qué debe hacer si no puede incorporarse?", zh: "通过加速车道并入高速公路时，谁有优先权？若无法立即并入应在哪里停等？" },
      options: [
        { en: "Vehicles on the motorway have priority; if needed, stop at the BEGINNING of the acceleration lane to preserve room to accelerate later.", es: "Tienen preferencia los vehículos de la autopista; si es necesario, deténgase al PRINCIPIO del carril de aceleración.", zh: "高速主路车辆优先；如需停车等待，应停在加速车道的「起点处」，留足后续加速距离！" },
        { en: "You have priority because you are entering from the right.", es: "Usted tiene prioridad por incorporarse por la derecha.", zh: "你从右侧汇入所以你有优先权。" },
        { en: "Drive to the very end of the acceleration lane and stop there.", es: "Avance hasta el final del carril y deténgase allí.", zh: "一直开到加速车道最末端停下。" }
      ],
      answer: 0,
      explanation: "超高频考点！并入高速必须让主路车；如需停车等空隙，必须停在加速车道的「起点（beginning）」，这样找到空隙后才有整段加速道把车速提起来！",
      keyRule: "加速车道等空隙停在「起点（beginning）」，绝不停在末端！"
    },
    {
      id: "CH4-06", chapter: 4, source: "official", errorCategory: "rule",
      q: { en: "Can motorcycles with two wheels use a HOV (VAO) lane when occupied ONLY by the rider?", es: "¿Pueden las motocicletas de dos ruedas circular por un carril VAO ocupadas solo por el conductor?", zh: "仅坐有骑手 1 人的两轮摩托车，可以使用 VAO / HOV 多乘员车道吗？" },
      options: [
        { en: "Yes.", es: "Sí.", zh: "可以。" },
        { en: "No, they must carry a passenger.", es: "No, deben llevar pasajero.", zh: "不可以，必须载一名乘客。" },
        { en: "Only if they are electric motorcycles.", es: "Solo si son eléctricas.", zh: "仅限电动摩托车。" }
      ],
      answer: 0,
      explanation: "摩托车（2 轮或 3 轮）、带 V-15 残疾人车、零排放 V-25 车、公交、出租、执行紧急任务的优先车辆，均可仅 1 人使用 VAO 车道！注意：带拖车的私家车（即使满员）禁止进 VAO！",
      keyRule: "VAO 单人可进：摩托/V-15/零排放/公交/出租/优先紧急车；带拖车禁止进 VAO！"
    },
    {
      id: "CH4-07", chapter: 4, source: "official", errorCategory: "rule",
      q: { en: "Outside built-up areas, on which side of the road should pedestrians walk if there is no sidewalk?", es: "Fuera de poblado, ¿por qué lado de la vía deben caminar los peatones si no hay zona peatonal?", zh: "在城外公路没有专用人行道时，行人应当靠道路哪一侧行走？" },
      options: [
        { en: "On the right-hand side, facing away from traffic.", es: "Por la derecha, en el mismo sentido del tráfico.", zh: "靠右侧顺车流走。" },
        { en: "On the left-hand side, facing oncoming traffic.", es: "Por la izquierda, de frente a los vehículos que se acercan.", zh: "靠左侧迎着来车方向走（方便看清迎面来车避险）。" },
        { en: "Either side is equally recommended.", es: "Por cualquiera de los dos lados.", zh: "哪侧都一样。" }
      ],
      answer: 1,
      explanation: "城外步行靠「左」迎车走！例外：推行自行车/轻便摩托、推手推车、坐轮椅或成队行进（如游行/队列）须靠「右」走。",
      keyRule: "城外行人靠左迎车走；推车/轮椅/队列靠右走！"
    },

    // ==================== CHAPTER 5: Speed Limits ====================
    {
      id: "CH5-01", chapter: 5, source: "official", errorCategory: "rule",
      q: { en: "On a Spanish conventional road (max 90 km/h), may a passenger car exceed the 90 km/h limit by 20 km/h (up to 110 km/h) when overtaking?", es: "En una carretera convencional (máx. 90 km/h), ¿puede un turismo rebasar en 20 km/h el límite para adelantar?", zh: "在西班牙最高限速 90 km/h 的普通公路上，私家车超车时可以临时提速 20 km/h（开到 110）吗？" },
      options: [
        { en: "Yes, up to 110 km/h.", es: "Sí, hasta 110 km/h.", zh: "可以，最高 110。" },
        { en: "No, the +20 km/h overtaking margin was abolished; 90 km/h cannot be exceeded.", es: "No, el margen de +20 km/h para adelantar fue suprimido; no se pueden superar los 90 km/h.", zh: "不可以！+20 km/h 超车特权已在 2022 年全面废除，严禁超过 90 km/h！" },
        { en: "Yes, only when overtaking trucks.", es: "Sí, solo al adelantar camiones.", zh: "仅超越卡车时可以。" }
      ],
      answer: 1,
      explanation: "超级重磅新规（2022.3.21 起生效）：西班牙已经彻底取消私家车和摩托车在普通公路超车 +20 km/h 的旧规！老教材上的 +20 已经作废，切勿选错！",
      keyRule: "普通公路超车 +20 km/h 已被彻底废除！任何道路超车都不能超最高限速！"
    },
    {
      id: "CH5-02", chapter: 5, source: "official", errorCategory: "number",
      q: { en: "What is the generic maximum speed limit on a single-lane urban road (one lane per direction, with separated pavement)?", es: "¿Cuál es la velocidad máxima genérica en una vía urbana de un único carril por sentido de circulación?", zh: "城区内「每方向仅一条车道」的道路（人行道与车行道有路缘高度差），最高限速是多少？" },
      options: [
        { en: "20 km/h.", es: "20 km/h.", zh: "20 km/h。" },
        { en: "30 km/h.", es: "30 km/h.", zh: "30 km/h。" },
        { en: "50 km/h.", es: "50 km/h.", zh: "50 km/h。" }
      ],
      answer: 1,
      explanation: "西班牙城区三档限速：人车同一平面（无台阶）= 20；每方向单车道 = 30；每方向 ≥2 条普通车道 = 50！",
      keyRule: "城区限速口诀：共面 20、单道 30、双道 50、城内高速 80！"
    },
    {
      id: "CH5-03", chapter: 5, source: "official", errorCategory: "number",
      q: { en: "What is the maximum speed limit on a motorway for a passenger car towing a light trailer (≤750 kg)?", es: "¿Cuál es la velocidad máxima en autopista para un turismo con un remolque ligero (≤750 kg)?", zh: "私家车牵引「轻型拖车（≤750 kg）」在高速公路上最高限速是多少？" },
      options: [
        { en: "100 km/h.", es: "100 km/h.", zh: "100 km/h。" },
        { en: "90 km/h.", es: "90 km/h.", zh: "90 km/h。" },
        { en: "80 km/h.", es: "80 km/h.", zh: "80 km/h。" }
      ],
      answer: 1,
      explanation: "西班牙法规统一标准：所有「带拖车的车辆组合（Automóviles con remolque）」在高速公路最高限速均为 90 km/h，在普通公路最高限速均为 80 km/h！",
      keyRule: "带拖车（无论轻重）：高速最高 90 km/h，普通公路最高 80 km/h！"
    },
    {
      id: "CH5-04", chapter: 5, source: "official", errorCategory: "number",
      q: { en: "What is the maximum speed limit on a motorway for a bus (with passenger seatbelts) or a light van/car-derived van (derivado de turismo)?", es: "¿Cuál es la velocidad máxima en autopista para un autobús o un derivado de turismo?", zh: "大巴车（配安全带）或小车改装货车（derivado de turismo）在高速公路的最高限速是多少？" },
      options: [
        { en: "120 km/h.", es: "120 km/h.", zh: "120 km/h。" },
        { en: "100 km/h.", es: "100 km/h.", zh: "100 km/h。" },
        { en: "90 km/h.", es: "90 km/h.", zh: "90 km/h。" }
      ],
      answer: 1,
      explanation: "高速三档矩阵记忆法：120（私家车/摩托/≤3500kg房车/皮卡）｜100（大巴/小车改装货车/混用客货车）｜90（卡车/厢式货车 furgón/所有带拖车车辆）！",
      keyRule: "高速三档记牢：120 小车摩托 ｜ 100 大巴客货 ｜ 90 卡车拖车。"
    },
    {
      id: "CH5-05", chapter: 5, source: "official", errorCategory: "number",
      q: { en: "What is the minimum permitted speed for ALL motor vehicles circulating on a motorway (without justified cause)?", es: "¿Cuál es la velocidad mínima permitida en autopista y autovía para cualquier vehículo de motor sin causa justificada?", zh: "在高速公路上无正当理由行驶时，所有机动车的法定最低限速是多少？" },
      options: [
        { en: "45 km/h.", es: "45 km/h.", zh: "45 km/h。" },
        { en: "60 km/h.", es: "60 km/h.", zh: "60 km/h。" },
        { en: "70 km/h.", es: "70 km/h.", zh: "70 km/h。" }
      ],
      answer: 1,
      explanation: "无论私家车还是卡车，在高速公路（Autopista/Autovía）上的法定最低限速统一为 60 km/h！",
      keyRule: "高速所有车型最低限速统一 = 60 km/h！"
    },
    {
      id: "CH5-06", chapter: 5, source: "official", errorCategory: "number",
      q: { en: "What is the maximum speed limit for a moped (ciclomotor ≤50cc) on any permitted road?", es: "¿Cuál es la velocidad máxima permitida para un ciclomotor en cualquier vía donde pueda circular?", zh: "轻便摩托车（moped ≤50cc）在任何允许通行的道路上最高限速是多少？" },
      options: [
        { en: "45 km/h.", es: "45 km/h.", zh: "45 km/h。" },
        { en: "50 km/h.", es: "50 km/h.", zh: "50 km/h。" },
        { en: "60 km/h.", es: "60 km/h.", zh: "60 km/h。" }
      ],
      answer: 0,
      explanation: "轻便摩托车（ciclomotor）和自行车一样，最高法定限速都是 45 km/h（自行车在长下坡允许超过 45，但轻便摩托绝不能超过 45！）。",
      keyRule: "轻便摩托最高 45 km/h 且禁上高速。"
    },
    {
      id: "CH5-07", chapter: 5, source: "official", errorCategory: "rule",
      q: { en: "On an urban road with 2 lanes in your direction, where one of those 2 lanes is a reserved BUS lane, what is the speed limit for cars?", es: "En una vía urbana con dos carriles por sentido, siendo uno de ellos carril reservado para BUS, ¿cuál es la velocidad máxima para los turismos?", zh: "一条城区道路同向有 2 条车道，但其中 1 条是公交专用道（BUS lane）。小汽车在这条路上的最高限速是多少？" },
      options: [
        { en: "50 km/h.", es: "50 km/h.", zh: "50 km/h。" },
        { en: "30 km/h (because reserved BUS lanes are NOT counted towards the general lane count).", es: "30 km/h (los carriles reservados no computan para el límite de 50).", zh: "30 km/h（公交专用道不计入普通车道数，实际仅算单车道！）。" },
        { en: "20 km/h.", es: "20 km/h.", zh: "20 km/h。" }
      ],
      answer: 1,
      trapHint: "BUS lane",
      explanation: "超高频真题陷阱！计算城区车道数决定 30 还是 50 时，公交专用道（BUS lane）和自行车道都不计入！2 − 1 = 仅剩 1 条普通车道 → 限速 30 km/h！",
      keyRule: "算城区车道数，先减掉公交专用道！剩 1 道 = 30，≥2 道 = 50。"
    },
    {
      id: "CH5-08", chapter: 5, source: "official", errorCategory: "rule",
      q: { en: "On a road outside built-up areas where overtaking is allowed, what safety distance must you keep from the vehicle ahead if you do NOT intend to overtake?", es: "En una vía fuera de poblado donde no pretende adelantar, ¿qué distancia de seguridad debe mantener con el vehículo precedente?", zh: "在城外允许超车的双向公路上，如果你「不打算超车」，与前车应保持怎样的安全车距？" },
      options: [
        { en: "Only enough distance to avoid colliding if it brakes suddenly.", es: "Solo la necesaria para no colisionar en caso de frenado brusco.", zh: "只要急刹不追尾就行。" },
        { en: "Enough distance to stop safely PLUS enough space to allow a vehicle behind to overtake you safely.", es: "La que permita detenerse sin colisionar y, además, permita al que le siga adelantarle con seguridad.", zh: "不仅要能急刹不追尾，还要留出足够空间让后车安全超越你并入！" },
        { en: "Exactly 100 metres.", es: "Exactamente 100 metros.", zh: "精确保持 100 米。" }
      ],
      answer: 1,
      explanation: "经典考点！城外普通公路若你不超车，必须留出「防追尾 + 方便后车超车插空」的双重车距！（例外：城区内、禁止超车路段、多车道同向道路或堵车排队时，只需保持防追尾车距即可）。",
      keyRule: "城外不超车：车距要能「防追尾 + 让后车超车切入」！隧道内跟车 ≥100 米（或 4 秒）。"
    },
    {
      id: "CH5-09", chapter: 5, source: "official", errorCategory: "number",
      q: { en: "Inside a tunnel, if you do not intend to overtake, what minimum safety distance must a passenger car keep from the vehicle ahead?", es: "Dentro de un túnel, si no pretende adelantar, ¿qué distancia mínima debe mantener un turismo respecto al vehículo que le precede?", zh: "在隧道内不打算超车时，私家车与前车必须保持至少多少米（或几秒）的安全距离？" },
      options: [
        { en: "At least 50 metres (or 2 seconds).", es: "Al menos 50 metros (o 2 segundos).", zh: "至少 50 米（或 2 秒）。" },
        { en: "At least 100 metres (or 4 seconds).", es: "Al menos 100 metros (o 4 segundos).", zh: "至少 100 米（或 4 秒）。" },
        { en: "At least 150 metres (or 6 seconds).", es: "Al menos 150 metros (o 6 segundos).", zh: "至少 150 米（或 6 秒，那是 >3500kg 重型车标准！）。" }
      ],
      answer: 1,
      explanation: "隧道安全车距必背：普通车（≤3,500 kg）≥100 米 或 4 秒；重型车（>3,500 kg）≥150 米 或 6 秒！",
      keyRule: "隧道安全距：小车 100米/4秒；大车 150米/6秒！"
    },

    // ==================== CHAPTER 6: Maneuvers ====================
    {
      id: "CH6-01", chapter: 6, source: "dgt2026", errorCategory: "number", signId: "P-22",
      q: { en: "Under Spain's 2026 traffic regulation reform, when overtaking a cyclist outside built-up areas, what speed and clearance rules must you follow?", es: "Según la reforma del Reglamento General de Circulación de 2026, al adelantar a un ciclista fuera de poblado, ¿qué normas debe cumplir?", zh: "【2026 新规】在城外公路超越自行车时，必须遵守哪项速度与横向距离规定？" },
      options: [
        { en: "Maintain at least 1.5 m lateral clearance and reduce speed by at least 20 km/h below the road's maximum speed limit.", es: "Dejar al menos 1,5 m de separación lateral y reducir la velocidad al menos 20 km/h por debajo del límite máximo de la vía.", zh: "保持至少 1.5 米横向间距，且全程比道路最高限速至少降低 20 km/h！" },
        { en: "Maintain 1.0 m lateral clearance and accelerate quickly past them.", es: "Dejar 1,0 m de separación y acelerar rápidamente.", zh: "留 1 米间距并迅速加速通过。" },
        { en: "Stay at the road's maximum speed limit without crossing any solid line.", es: "Mantener el límite máximo sin pisar la línea continua.", zh: "保持限速且绝不能压实线（超自行车安全时允许压实线！）。" }
      ],
      answer: 0,
      explanation: "【2026.10 生效新规】城外超自行车三要求：① 车速至少比道路最高限速降 20 km/h；② 横向距离 ≥1.5 米（安全无对向车时允许跨越白色实线！）；③ 同向 ≥2 车道时必须完整变道！违规扣 6 分！",
      keyRule: "2026 超自行车铁律：降速 20 + 留 1.5 米 + 多车道全变道（安全时可压实线），违规扣 6 分！"
    },
    {
      id: "CH6-02", chapter: 6, source: "dgt2026", errorCategory: "number",
      q: { en: "When driving behind a cyclist in the same lane inside a built-up (urban) area, what minimum following safety distance should be kept under the 2026 rules?", es: "Al circular detrás de un ciclista en el mismo carril en zona urbana, ¿qué distancia mínima de seguridad se establece?", zh: "【2026 新规】在城区同车道跟车在自行车后方时，应保持至少多少米的安全距离？" },
      options: [
        { en: "At least 2 metres.", es: "Al menos 2 metros.", zh: "至少 2 米。" },
        { en: "At least 5 metres.", es: "Al menos 5 metros.", zh: "至少 5 米。" },
        { en: "At least 15 metres.", es: "Al menos 15 metros.", zh: "至少 15 米。" }
      ],
      answer: 1,
      explanation: "新规要求城区内与前方同车道骑行者保持至少 5 米安全跟车距离，防止自行车突发急刹或摔倒导致碾压。",
      keyRule: "城区跟自行车 ≥5 米；城外超自行车横向 ≥1.5 米且降速 20。"
    },
    {
      id: "CH6-03", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "When overtaking a cyclist on a conventional road with a continuous (solid) centre line, may you cross the solid line if there is no oncoming danger?", es: "Al adelantar a un ciclista en una carretera con línea longitudinal continua, ¿puede rebasar la línea continua si no hay peligro?", zh: "在画有中央白色实线的普通公路超越自行车，确认对向安全无危险时，可以越过实线吗？" },
      options: [
        { en: "Yes, you may occupy part or all of the opposite lane even crossing a solid line, provided it is completely safe.", es: "Sí, está permitido ocupar parte o la totalidad del carril contrario aunque exista línea continua, siempre que no haya peligro.", zh: "可以！安全前提下允许压/越实线借用对向车道以保证 1.5 米横向间距。" },
        { en: "No, a continuous white line can never be crossed under any circumstances.", es: "No, una línea continua nunca se puede cruzar.", zh: "不可以，实线绝不能越。" },
        { en: "Only if the cyclist waves you through.", es: "Solo si el ciclista hace una señal.", zh: "只有骑手招手才可以。" }
      ],
      answer: 0,
      explanation: "超越自行车、轻便摩托、行人、动物或故障障碍物时，只要确保对向无危险，法律明确允许跨越白色实线留出安全横向距离！",
      keyRule: "超越单车/轻便摩托/行人/故障车 = 安全时允许越实线！"
    },
    {
      id: "CH6-04", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "In which of the following cases is overtaking on the RIGHT allowed?", es: "¿En cuál de los siguientes casos está permitido adelantar por la DERECHA?", zh: "下列哪种情况法律明确允许「从右侧超车」？" },
      options: [
        { en: "When the vehicle ahead clearly indicates its intention to turn left (or stop on the left) and there is sufficient space on the right.", es: "Cuando el conductor del vehículo que pretende adelantar indique claramente su propósito de girar a la izquierda y exista espacio suficiente.", zh: "前车明确示意向左转弯（或靠左停靠）且右侧空间充足。" },
        { en: "On a motorway whenever the left lane is moving slower than 120 km/h.", es: "En autopista siempre que el carril izquierdo vaya por debajo de 120 km/h.", zh: "高速上只要左车道比 120 慢就能从右超。" },
        { en: "Never; overtaking is always strictly on the left.", es: "Nunca, siempre debe hacerse por la izquierda.", zh: "绝对不允许。" }
      ],
      answer: 0,
      explanation: "右侧超车仅限 3 种法定情形：① 前车明确左转且右侧有足够空间；② 双向道路中央行驶的有轨电车；③ 城区划有标线的同向多车道。",
      keyRule: "右侧超车三大例外：前车左转、双向路中央电车、城区多车道。"
    },
    {
      id: "CH6-05", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "When is a stationary vehicle considered 'stopping' (parada) rather than 'parking' (estacionamiento)?", es: "¿Cuándo se considera una inmovilización como 'parada' y no 'estacionamiento'?", zh: "在西班牙交规中，怎样才算「临停（parada）」而不是「长停（estacionamiento）」？" },
      options: [
        { en: "Voluntary immobilization lasting LESS than 2 minutes AND the driver does NOT leave the vehicle.", es: "Inmovilización voluntaria inferior a 2 minutos sin que el conductor abandone el vehículo.", zh: "主动停靠时间「少于 2 分钟」且「司机不离开车辆」。" },
        { en: "Any immobilization under 5 minutes with hazard lights on.", es: "Cualquier detención menor de 5 minutos con luces de emergencia.", zh: "开着双闪停 5 分钟以内。" },
        { en: "Stopping at a red traffic light.", es: "Detenerse ante un semáforo en rojo.", zh: "等红灯（那是被迫停车 detención，不是 parada！）。" }
      ],
      answer: 0,
      explanation: "区分三个词：① Detención = 被迫停车（红灯、堵车、故障）；② Parada = 临停（主动、<2 分钟、人不离车）；③ Estacionamiento = 长停（≥2 分钟或司机离车）。",
      keyRule: "临停 Parada = 主动 + <2分钟 + 人不离车；超一项即算长停 Estacionamiento！"
    },
    {
      id: "CH6-06", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "When parking a car uphill on a steep slope with a kerb, which way should you turn the front wheels and which gear should you engage?", es: "Al estacionar un turismo en una pendiente ascendente pronunciada con bordillo, ¿hacia dónde debe girar las ruedas y qué marcha dejar puesta?", zh: "在带路缘石的陡上坡停车时，前轮方向和挡位应如何放置？" },
      options: [
        { en: "Turn front wheels AWAY from the kerb (towards the road centre) and engage 1st gear.", es: "Girar las ruedas hacia el centro de la calzada y poner la primera velocidad.", zh: "前轮向左（背离路缘朝路心），挂 1 挡（自动挡挂 P 挡）。" },
        { en: "Turn front wheels TOWARDS the kerb and engage reverse gear.", es: "Girar las ruedas hacia el bordillo y poner marcha atrás.", zh: "前轮朝向路缘，挂倒挡（那是下坡停车的做法！）。" },
        { en: "Keep wheels straight and leave in neutral.", es: "Dejar las ruedas rectas en punto muerto.", zh: "车轮回正挂空挡。" }
      ],
      answer: 0,
      explanation: "防溜车物理逻辑：上坡万一向后溜车，前轮背离路缘 → 后溜时轮胎后缘立刻卡住路缘石 + 挂 1 挡牵制；下坡防向前溜车 → 前轮朝向路缘 + 挂倒挡！",
      keyRule: "上坡停车挂 1 挡、前轮背路缘；下坡停车挂倒挡、前轮朝路缘！"
    },
    {
      id: "CH6-07", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "When you are about to perform a maneuver (lane change, turn, overtaking), what is the mandatory RSM safety sequence?", es: "Antes de iniciar cualquier maniobra, ¿cuál es la regla de seguridad RSM?", zh: "执行任何变道、超车或转弯动作前，必须按什么顺序执行 RSM 规则？" },
      options: [
        { en: "Signal first → Look in mirrors → Execute maneuver.", es: "Señalizar → Mirar espejos → Maniobrar.", zh: "先打灯 → 再看镜 → 执行动作。" },
        { en: "Mirrors (Retrovisor) → Signal (Señal) → Maneuver (Maniobra).", es: "Retrovisor (observar) → Señalizar → Maniobrar.", zh: "先观察后视镜（R）→ 再提前打转向灯示意（S）→ 最后执行动作（M）。" },
        { en: "Maneuver → Signal → Check mirrors.", es: "Maniobrar → Señalizar → Retrovisor.", zh: "先变道再打灯。" }
      ],
      answer: 1,
      explanation: "RSM 三步铁律：R (Retrovisor 看镜观察安全) → S (Señal 打灯告知意图) → M (Maniobra 平稳操作)。注意：打转向灯只表达意图，绝不赋予你优先权！",
      keyRule: "永远先看镜（R）、再打灯（S）、最后动方向（M）；打灯不等于有优先权！"
    },
    {
      id: "CH6-08", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "If a driver extends their LEFT arm horizontally out of the window with the palm down and moves it up and down, what are they signaling?", es: "Si un conductor saca el brazo izquierdo horizontalmente y lo mueve de arriba abajo con la palma hacia el suelo, ¿qué indica?", zh: "如果前车司机将左臂水平伸出窗外、掌心向下反复上下摆动，表示什么？" },
      options: [
        { en: "They are turning right.", es: "Que va a girar a la derecha.", zh: "准备右转（左臂向上折成 90° 才是右转！）。" },
        { en: "They intend to brake considerably or slow down.", es: "Su intención de inmovilizar el vehículo o frenar de modo considerable.", zh: "准备明显减速或停车。" },
        { en: "They are reversing.", es: "Que va a circular marcha atrás.", zh: "准备倒车（手心朝后水平伸出才是倒车！）。" }
      ],
      answer: 1,
      explanation: "手臂手势优先于灯光！左臂平伸 = 左转；左臂向上弯 90° = 右转；左臂掌心向后平伸 = 倒车；左臂掌心向下上下挥动 = 减速/刹车！",
      keyRule: "手臂信号（且优先于车灯）：平伸左转、上折右转、掌后倒车、下摆刹车！"
    },
    {
      id: "CH6-09", chapter: 6, source: "official", errorCategory: "rule",
      q: { en: "On a one-way urban street, on which side(s) may you stop or park if no sign prohibits it?", es: "En una vía urbana de sentido único, ¿en qué lado o lados se puede parar o estacionar si no está prohibido?", zh: "在城区单行道上，如果没有禁止标牌，可以在哪一侧停车？" },
      options: [
        { en: "Only on the right-hand side.", es: "Solo en el lado derecho.", zh: "只能停在右侧。" },
        { en: "On both the right-hand and left-hand sides.", es: "Tanto en el lado derecho como en el izquierdo.", zh: "左侧和右侧都可以停！" },
        { en: "Only on the left-hand side.", es: "Solo en el lado izquierdo.", zh: "只能停在左侧。" }
      ],
      answer: 1,
      explanation: "区分城区 vs 城外、单向 vs 双向：城区双向道 = 只能停右侧；城区单向道 = 左右两侧皆可停！城外任何道路 = 只能停右侧（且离开车行道与可通行路肩）。",
      keyRule: "城区单行道左右皆可停；城区双向道 & 城外公路只能停右侧！"
    },

    // ==================== CHAPTER 7: Right of Way ====================
    {
      id: "CH7-01", chapter: 7, source: "official", errorCategory: "rule",
      q: { en: "At an unmarked intersection where a paved road crosses an unpaved dirt track, who has priority?", es: "En una intersección sin señalizar entre una vía pavimentada y una vía sin pavimentar, ¿quién tiene preferencia?", zh: "在无标志路口，一条铺装柏油路与一条土路相交（土路在柏油路右侧），谁享有优先权？" },
      options: [
        { en: "Vehicles on the unpaved track because they approach from the right.", es: "Los vehículos de la vía sin pavimentar por venir por la derecha.", zh: "土路车，因为它从右侧驶来。" },
        { en: "Vehicles circulating on the paved road.", es: "Los vehículos que circulan por la vía pavimentada.", zh: "铺装柏油路上的车辆优先！" },
        { en: "Whoever arrives faster.", es: "El que llegue más rápido.", zh: "谁快谁先走。" }
      ],
      answer: 1,
      explanation: "无标志「右车优先」的 4 大例外：① 铺装路优先于未铺装土路；② 铁轨车（火车/电车）优先；③ 环岛内车辆优先于进入环岛车辆；④ 高速主路优先于汇入匝道！",
      keyRule: "无标志破除右车优先四大特例：铺装路 > 土路、轨道车、环岛内车、高速主路。"
    },
    {
      id: "CH7-02", chapter: 7, source: "official", errorCategory: "rule",
      q: { en: "When approaching a roundabout (glorieta) with no priority signs, who has right of way?", es: "Al acercarse a una glorieta sin señales de prioridad, ¿quién tiene preferencia de paso?", zh: "接近一个没有让行牌的环岛（glorieta）时，谁有优先通行权？" },
      options: [
        { en: "Vehicles entering the roundabout from the right.", es: "Los vehículos que entran por la derecha.", zh: "正要驶入环岛的车辆。" },
        { en: "Vehicles already circulating INSIDE the roundabout.", es: "Los vehículos que ya se encuentran circulando DENTRO de la glorieta.", zh: "已经在环岛「内部」行驶的车辆优先！" },
        { en: "Heavy vehicles over 3,500 kg.", es: "Los vehículos pesados.", zh: "重型车辆优先。" }
      ],
      answer: 1,
      explanation: "环岛铁律：环岛内行驶的车辆永远优先于准备进入环岛的车辆！且驶出环岛必须提前变到最外侧（右侧）车道，绝不可直接从内圈斜切驶出！",
      keyRule: "环岛：内圈已行车优先；出环岛必走最外侧车道！"
    },
    {
      id: "CH7-03", chapter: 7, source: "official", errorCategory: "rule",
      q: { en: "A group (peloton) of cyclists is approaching a roundabout. The first cyclist has ALREADY entered the roundabout. Who has right of way?", es: "Un grupo de ciclistas llega a una glorieta y el primero ya ha entrado en ella. ¿Quién tiene prioridad?", zh: "一队骑行者到达环岛，领头第 1 名骑手已经进入环岛内，后面队员还没进。此时谁享有优先权？" },
      options: [
        { en: "Only the first cyclist; the rest must give way to cars.", es: "Solo el primer ciclista; el resto debe ceder el paso.", zh: "只有第 1 个骑手优先，其余队员要让汽车。" },
        { en: "The ENTIRE group of cyclists is treated as a single vehicle unit and has priority from the first to the last rider.", es: "Todo el grupo de ciclistas tiene prioridad como una sola unidad, desde el primero hasta el último.", zh: "整支骑行车队被视为一个整体，从第一个到最后一个都享有优先权！" },
        { en: "Cars always have priority over cyclists in roundabouts.", es: "Los coches siempre tienen prioridad.", zh: "汽车永远优先。" }
      ],
      answer: 1,
      explanation: "西班牙高频必考规则！成群骑行者（pelotón）在路口和环岛中视为「一整辆车」——只要排头第一名骑手已经进入路口/环岛，汽车必须等最后一名骑手也全部通过后才能行驶！",
      keyRule: "骑行车队 = 一个整体！排头进了环岛，全队优先！"
    },
    {
      id: "CH7-04", chapter: 7, source: "official", errorCategory: "rule",
      q: { en: "Even if you have a green light at a busy urban intersection, what must you do if traffic ahead is jammed and you would block the crossing?", es: "Aunque el semáforo esté en verde, si por congestión prevé que quedará detenido obstruyendo el cruce, ¿qué debe hacer?", zh: "即使绿灯亮起，但如果前方拥堵、开过去会停在路口中央挡住横向车流，应怎么做？" },
      options: [
        { en: "Enter anyway because the light is green.", es: "Entrar igualmente porque está en verde.", zh: "绿灯就能开进去堵着。" },
        { en: "Do NOT enter the intersection until there is clear space to cross completely without blocking it.", es: "No penetrar en la intersección hasta poder cruzarla sin obstruir la circulación transversal.", zh: "绝不驶入路口，在停止线前等待直到前方有空间能完整通过！" },
        { en: "Cross using the pedestrian crossing.", es: "Quedarse sobre el paso de peatones.", zh: "停在斑马线上等。" }
      ],
      answer: 1,
      explanation: "无论绿灯还是享有优先权，只要预见会停在路口、斑马线或铁路道口内阻挡横向交通，就必须停在路口外等待！",
      keyRule: "宁等一个灯，绝不进路口/斑马线/铁轨内堵死！"
    },
    {
      id: "CH7-05", chapter: 7, source: "official", errorCategory: "rule",
      q: { en: "When turning into another street, pedestrians are already crossing that street even though there is NO zebra crossing painted. Who has priority?", es: "Al girar para entrar en otra vía, hay peatones cruzándola aunque NO exista paso de peatones. ¿Quién tiene preferencia?", zh: "你转弯进入另一条街道时，虽然没有画斑马线，但已有行人正在横穿该街道。谁有优先权？" },
      options: [
        { en: "The pedestrians.", es: "Los peatones.", zh: "行人优先！" },
        { en: "The turning vehicle, because there is no zebra crossing.", es: "El vehículo, al no haber paso de peatones.", zh: "汽车优先，因为没画斑马线。" },
        { en: "Whoever sounds a warning first.", es: "Quien avise primero.", zh: "谁先示意谁先过。" }
      ],
      answer: 0,
      explanation: "行人享有优先权的 4 大法定场景：① 斑马线；② 转弯进入另一条路且行人已在过街（即使无斑马线！）；③ 车辆横穿路肩且行人在路肩行走；④ 公交站上下客区域及步行区/S-28 休闲游戏区！",
      keyRule: "转弯进他路，哪怕没斑马线，只要行人已在过街就必须让行人！"
    },
    {
      id: "CH7-06", chapter: 7, source: "official", errorCategory: "rule",
      q: { en: "If you are driving a non-priority private car transporting a gravely injured person to hospital in an emergency, may you run red lights?", es: "Si conduce un vehículo particular en servicio de urgencia llevando a un herido grave al hospital, ¿puede saltarse un semáforo en rojo?", zh: "普通私家车（非优先车辆）在紧急送重伤员去医院时，能否闯红灯？" },
      options: [
        { en: "Yes, if you wave a white handkerchief and honk.", es: "Sí, agitando un pañuelo y tocando el claxon.", zh: "可以，只要挥白手帕并按喇叭。" },
        { en: "No, non-priority vehicles in emergency MUST still obey all traffic rules, especially at intersections and traffic lights.", es: "No, debe respetar siempre las normas de circulación, especialmente en intersecciones y semáforos.", zh: "不可以！非优先车辆即使开双闪/挥手帕求助，仍必须严格遵守红绿灯和路口交规！" },
        { en: "Yes, at night only.", es: "Sí, pero solo de noche.", zh: "仅夜间可以。" }
      ],
      answer: 1,
      explanation: "私家车紧急送医可开启双闪、间歇按喇叭或挥手帕提醒他车让道，但绝不享有警车/救护车的特权，严禁闯红灯或逆行！",
      keyRule: "私家车紧急送医 = 可开双闪按喇叭求助，但必须遵守红绿灯等交规！"
    },

    // ==================== CHAPTER 8: Freight & Passengers ====================
    {
      id: "CH8-01", chapter: 8, source: "official", errorCategory: "number",
      q: { en: "On a standard passenger car (turismo), how far may an INDIVISIBLE load (such as a surfboard or ladder) protrude from the REAR?", es: "En un turismo, ¿cuánto puede sobresalir una carga INDIVISIBLE por la parte posterior?", zh: "普通私家车运载「不可拆分」货物（如冲浪板、梯子）时，最多允许向车尾后方伸出车长的百分之几？" },
      options: [
        { en: "Up to 10% of the vehicle's length.", es: "Hasta un 10% de la longitud del vehículo.", zh: "车长的 10%（那是「可拆分」货物上限！）。" },
        { en: "Up to 15% of the vehicle's length.", es: "Hasta un 15% de la longitud del vehículo.", zh: "车长的 15%。" },
        { en: "Up to 25% of the vehicle's length.", es: "Hasta un 25% de la longitud del vehículo.", zh: "车长的 25%。" }
      ],
      answer: 1,
      explanation: "私家车载货伸出铁律：绝不能向前或向两侧伸出！只能向后方伸出：可拆分（divisible）≤10%，不可拆分（indivisible）≤15%，且必须挂红白斜纹 V-20 标牌！",
      keyRule: "私家车货只向后伸：可拆 10%、不可拆 15%，必挂 V-20！"
    },
    {
      id: "CH8-02", chapter: 8, source: "official", errorCategory: "rule",
      q: { en: "May a load transported by a passenger car (turismo) protrude laterally (out of the sides) or from the front?", es: "¿Puede la carga de un turismo sobresalir por los laterales o por la parte delantera?", zh: "私家车运载的货物可以向车头前方或车身两侧伸出吗？" },
      options: [
        { en: "Yes, up to 40 cm on each side.", es: "Sí, hasta 40 cm por cada lado.", zh: "可以，每侧最多 40 厘米。" },
        { en: "No, on a passenger car a load may ONLY protrude from the rear.", es: "No, en un turismo la carga solo puede sobresalir por la parte trasera.", zh: "绝不可以！私家车货物只能向后方伸出。" },
        { en: "Yes, from the front up to 10%.", es: "Sí, por delante hasta un 10%.", zh: "可以向前伸出 10%。" }
      ],
      answer: 1,
      explanation: "只有「专运货物车辆（vehículo destinado exclusivamente al transporte de mercancías）」才允许前后或有限侧向伸出；普通私家车（turismo）绝不能向前或向两侧伸出！",
      keyRule: "私家车（turismo）：前 0、侧 0，只准向后伸！"
    },
    {
      id: "CH8-03", chapter: 8, source: "official", errorCategory: "number",
      q: { en: "Up to what height must children travel in an approved Child Restraint System (CRS / SRI) in Spain?", es: "¿Hasta qué estatura es obligatorio que los menores utilicen un sistema de retención infantil (SRI) homologado?", zh: "在西班牙，身高不超过多少厘米的未成年人必须使用合规儿童安全座椅（SRI）？" },
      options: [
        { en: "Up to 120 cm.", es: "Hasta 120 cm.", zh: "120 cm 以下。" },
        { en: "Up to and including 135 cm.", es: "Igual o inferior a 135 cm.", zh: "135 cm 及以下（推荐用至 150 cm）。" },
        { en: "Only under 8 years old regardless of height.", es: "Solo menores de 8 años sin importar la estatura.", zh: "只看年龄不管身高。" }
      ],
      answer: 1,
      explanation: "西班牙法律按「身高」而非仅按年龄：身高 ≤135 cm 强制使用认证儿童安全座椅，且原则上必须坐在后排！",
      keyRule: "儿童座椅法定红线 = 身高 ≤135 cm（坐后排为主）。"
    },
    {
      id: "CH8-04", chapter: 8, source: "official", errorCategory: "rule",
      q: { en: "If a rear-facing child seat must exceptionally be installed on the front passenger seat, what mandatory action must be taken?", es: "Si excepcionalmente se coloca una sillita infantil orientada hacia atrás en el asiento delantero, ¿qué es obligatorio hacer?", zh: "在例外情况下不得不把「反向安装」的儿童座椅放在副驾驶座时，必须怎么做？" },
      options: [
        { en: "Deactivate the front passenger airbag.", es: "Desactivar el airbag frontal del pasajero.", zh: "必须关闭（停用）副驾驶正面安全气囊！" },
        { en: "Keep the airbag active for double protection.", es: "Mantener el airbag activado para mayor protección.", zh: "保持气囊开启以双重保护。" },
        { en: "Recline the seat all the way back.", es: "Inclinar totalmente el respaldo.", zh: "把靠背完全放平。" }
      ],
      answer: 0,
      explanation: "副驾安全气囊爆开瞬间的冲击力会对反向安装的婴儿提篮造成致命伤害，因此必须彻底关闭副驾正面气囊！",
      keyRule: "副驾反向儿童座椅 = 强制关闭副驾正面气囊！"
    },
    {
      id: "CH8-05", chapter: 8, source: "official", errorCategory: "rule",
      q: { en: "When a load protrudes from the rear of a passenger car at NIGHT, what signaling is required?", es: "Cuando la carga sobresale por la parte trasera de un turismo de NOCHE, ¿cómo debe señalizarse?", zh: "夜间驾驶私家车且车尾有伸出货物时，必须如何标识？" },
      options: [
        { en: "Only the red-and-white striped V-20 panel.", es: "Solo el panel V-20.", zh: "只挂 V-20 标牌即可。" },
        { en: "The V-20 panel PLUS a red light at the rear end of the load.", es: "El panel V-20 y además una luz roja en el extremo posterior de la carga.", zh: "挂 V-20 红白斜纹标牌 + 货物末端加挂一盏红灯！" },
        { en: "A white light at the rear end of the load.", es: "Una luz blanca en la parte trasera.", zh: "加挂一盏白灯。" }
      ],
      answer: 1,
      explanation: "白天挂 V-20 标牌（如货物横向占满车宽，挂两块形成倒 V 字）；夜间或低能见度必须在 V-20 基础上再加一盏红灯（向前伸出的货运车加白灯）。",
      keyRule: "车尾伸出货：白天挂 V-20，夜间 V-20 + 红灯！"
    }
  ];

  window.DGT_DATA.QUESTIONS.push(...BANK_A);
})();
