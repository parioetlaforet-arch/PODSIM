



(function () {
   window.PODSIM_SCENARIOS = window.PODSIM_SCENARIOS || [];

   window.PODSIM_SCENARIOS.push({
     id: "case03_object9x",
     code: "CASE 03",
     title: "OBJECT-9X // THE LOOP",
     summary: "高重力 6.60 m/s^2 の未知天体 HEAVY へ降下し、180度反転星図・模擬化学データ・先行機喪失の全真相へ到達する。",
     introComm: "[MISSION CTRL] CASE 03 FINAL. DEPLOY TO 4:HEAVY AND CLIMB >75M WITH [STAR: GUIDE].",
     finalComm: "[MOTHERSHIP] VERIFICATION COMPLETE. SIMULATION OVERRIDE LIFTED. REAL DESCENT ARMED.",
    finalReport: "全真相解決: OBJECT-9X は太陽系外から捕獲された実在の超高密度 Fe-Ni 金属核天体 (g=6.60 m/s^2) であり、玄武岩層には自己触媒的な系外アミノ酸前駆体膜が実在していた。先行機 UNIT-06 が強重力と乱流で喪失した後、母艦は最後の1機 POD-01 の生還を確実にするため、1990年代の教科書化学テーブルと180度反転光学ドームで月・火星・タイタンを模擬したハードウェア検証空間 (LOOP) に機体を繋ぎ続けていた。今回のブラックボックス回収と帰還をもって検証は完了し、実機による本番降下が承認された。",
     terrains: {
       HEAVY: {
         roughnessScale: 0.92,
         padA: { idx: 32, segs: 3, apronLeft: 1, apronRight: 2, yOffset: 2, yBias: 0.5, yJitter: 8, label: "PAD-A (ASSAY)" },
         padB: { idx: 52, segs: 2, apronLeft: 2, apronRight: 2, yOffset: 20, yBias: 0.5, yJitter: 6, label: "PAD-B (CORE)" },
         features: [
           { type: "spike", x: -112, halfW: 30, height: 42, sharpness: 1.9, jitter: 8 },
           { type: "spike", x: 16, halfW: 34, height: 46, sharpness: 2.0, jitter: 9 },
           { type: "crater", x: 104, halfW: 40, depth: 20, rimHeight: 8, jitter: 3 },
           { type: "spike", x: 172, halfW: 32, height: 48, sharpness: 1.9, jitter: 8 }
         ],
         landmarks: [
           { type: "relay_beacon", x: -32, height: 4.0, label: "LIVE-SENSOR", pulseColor: "#c57bff" },
           { type: "excavation_light", x: 84, dir: 1, height: 3.4, coneLen: 9.0 },
           { type: "monolith", x: 91, width: 1.8, height: 6.2, label: "OBJECT-9X" },
           { type: "wreck", x: 118, label: "UNIT-06 CORE", angleDeg: 34, scale: 0.88, beaconColor: "#c57bff" }
         ]
       }
     },
     nodes: [
       {
         id: "c3_heavy_dome",
         env: "HEAVY",
         requires: [],
         title: "OPTICAL DOME",
         brief: "4:HEAVY で高度 75m 以上へ上昇し [STAR: GUIDE] を点灯",
         commOnEnter: "[MISSION CTRL] 4:HEAVY: CLIMB >75M AND ENABLE [STAR: GUIDE] TO SCAN SKY.",
         trigger: { type: "ALT_STAR_GUIDE", minAlt: 75 },
         commOnClear: "[POD-01] SKY GRID DECODED. 180-DEG ROLL IS AN INVERTED OPTICAL PROJECTION.",
         clueLog: "LOG-3A [HEAVY]: 玄武岩スパイク上空75mで [STAR: GUIDE] の座標歪みを解析。180度反転星図は暗号ではなく、母艦ドッキングベイ内の光学投影ドームが上下反転したままキャリブレーションされていた痕跡だった。"
       },
       {
         id: "c3_heavy_assay",
         env: "HEAVY",
         requires: ["c3_heavy_dome"],
         title: "REAL ASSAY",
         brief: "4:HEAVY PAD-A に着陸し 3秒静止して本物の化学組成を測定",
         commOnEnter: "[MISSION CTRL] 4:HEAVY: HOLD ON PAD-A FOR 3.0S. LIVE SENSORS ENGAGED.",
         trigger: { type: "HOLD_PAD", padIndex: 0, holdSec: 3.0 },
         commOnClear: "[POD-01] LIVE NOISE DETECTED! Fe-Ni CORE + SELF-CATALYZING ORGANIC FILM.",
         clueLog: "LOG-3B [HEAVY]: 初めて教科書テーブルではない『生きたノイズを含む実測データ』を取得。表面重力 6.60 m/s^2 を生む高密度 Fe-Ni 金属核と、系外起源 12C/13C を持つ自己触媒型アミノ酸前駆体膜の実在を確定した。"
       },
       {
         id: "c3_heavy_dock",
         env: "HEAVY",
         requires: ["c3_heavy_assay"],
         title: "BREAK THE LOOP",
         brief: "4:HEAVY PAD-B に着陸して記録を回収後、母艦へドッキング帰還",
         commOnEnter: "[MISSION CTRL] 4:HEAVY: TOUCH DOWN PAD-B, RECOVER UNIT-06 CORE, THEN DOCK.",
         trigger: { type: "LAND_PAD_THEN_DOCK", padIndex: 1 },
         commOnPhase1: "[POD-01] UNIT-06 RECORDER SECURED. ASCEND AND DOCK TO BREAK THE LOOP.",
         commOnClear: "[MOTHERSHIP] DOCK CONFIRMED. HARDWARE-IN-THE-LOOP TEST PASSED. ALL CASES SOLVED.",
         clueLog: "FINAL [HEAVY]: 狭小 PAD-B から UNIT-06 の実機フライトレコーダを回収し母艦へ生還。これまでの4天体飛行が『実在の OBJECT-9X 攻略に向けた母艦主導の最終模擬検証』であったことが証明され、すべての謎が1本に繋がった。"
       }
     ]
   });
})();

