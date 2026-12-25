



(function () {
   window.PODSIM_SCENARIOS = window.PODSIM_SCENARIOS || [];

   window.PODSIM_SCENARIOS.push({
     id: "case01_precursor",
     code: "CASE 01",
     title: "THE INVERTED PRECURSOR",
     summary: "月面 PAD-B で検出された先行機 UNIT-06 の残骸信号と、180度反転された星図の謎を追い、外縁部の未知座標を特定する。",
     introComm: "[MISSION CTRL] CASE 01 START. HOLD ON 1:MOON PAD-B FOR 3S TO PULL BEACON.",
     finalComm: "[MOTHERSHIP] CASE 01 CLEARED. VECTOR LOCKED ON OBJECT-9X. CHECK [LOG].",
   finalReport: "小謎解決: UNIT-06 が星図を180度反転させていたのは故障ではなく、外部傍受を避けるための天測暗号だった。火星のメサ方位とタイタン雲上の夏の大三角から外縁座標 OBJECT-9X が特定された。 / 残る違和感: 月・火星・タイタンで取得した星図ログの基準時刻が、光通信遅延を無視してミリ秒単位まで完全一致している。",
     terrains: {
       MOON: {
         roughnessScale: 0.90,
         padA: { idx: 32, segs: 3, yOffset: -2, yBias: 0.4, yJitter: 10, label: "PAD-A (MARE)" },
         padB: { idx: 52, segs: 2, yOffset: 18, yBias: 0.5, yJitter: 6, label: "PAD-B (PIT)" },
         features: [
           { type: "ridge", x: 18, halfW: 34, height: 34, jitter: 8 },
           { type: "crater", x: 104, halfW: 34, depth: 18, rimHeight: 7, jitter: 3 }
         ],
       landmarks: [
           { type: "excavation_light", x: 86, dir: 1, height: 3.4, coneLen: 8.5 },
           { type: "wreck", x: 118, label: "UNIT-06", angleDeg: 22, scale: 0.86, beaconColor: "#ff6b6b" }
         ]
       },
       MARS: {
         roughnessScale: 0.88,
         padA: { idx: 32, segs: 3, apronLeft: 1, apronRight: 1, yOffset: -4, yBias: 0.4, yJitter: 10, label: "PAD-A (BASIN)" },
         padB: { idx: 52, segs: 2, apronLeft: 1, apronRight: 2, yOffset: -14, yBias: 0.5, yJitter: 8, label: "PAD-B (MESA)" },
         features: [
           { type: "mesa", x: 24, halfW: 36, topHalfW: 16, height: 30, jitter: 6 },
           { type: "mesa", x: 168, halfW: 44, topHalfW: 20, height: 38, jitter: 7 }
         ],
         landmarks: [
           { type: "relay_beacon", x: 118, height: 4.2, label: "MESA-FIX", pulseColor: "#ffae6c" }
         ]
       },
       TITAN: {
         roughnessScale: 0.85,
         padA: { idx: 32, segs: 3, apronLeft: 2, apronRight: 2, yOffset: 4, yBias: 0.5, yJitter: 8, label: "PAD-A (DUNE)" },
         padB: { idx: 52, segs: 2, apronLeft: 2, apronRight: 2, yOffset: 6, yBias: 0.5, yJitter: 8, label: "PAD-B (LAKE)" },
         features: [
           { type: "ridge", x: 22, halfW: 48, height: 22, jitter: 6 },
           { type: "ridge", x: -135, halfW: 52, height: 26, jitter: 6 }
         ],
         landmarks: [
           { type: "cryo_vent", x: -74, halfW: 1.5, plumeH: 6.4, label: "CH4-VENT" },
           { type: "relay_beacon", x: 119, height: 4.0, label: "SKY-NODE", pulseColor: "#d6b85a" }
         ]
       }
     },
     nodes: [
       {
         id: "c1_moon_hold",
         env: "MOON",
         requires: [],
         title: "LUNAR BEACON",
         brief: "1:MOON PAD-B に着陸し 3秒静止してビーコンを抽出",
         commOnEnter: "[MISSION CTRL] 1:MOON: LAND ON PAD-B AND HOLD 3.0S FOR BEACON DUMP.",
         trigger: { type: "HOLD_PAD", padIndex: 1, holdSec: 3.0 },
         commOnClear: "[POD-01] UNIT-06 BEACON PULLED. STAR CHART INVERTED 180 DEG.",
         clueLog: "LOG-1A [MOON]: 狭小パッド PAD-B のレゴリス上から先行機 UNIT-06 のビーコンを抽出。内蔵星図が意図的に180度反転されており、火星とタイタンの2地点へ暗号パケットが振り分けられていた。"
       },
       {
         id: "c1_mars_mesa",
         env: "MARS",
         requires: ["c1_moon_hold"],
         title: "NORTHERN BEARING",
         brief: "2:MARS PAD-B に着陸しメサ稜線と北天星座を照合",
         commOnEnter: "[MISSION CTRL] 2:MARS: TOUCH DOWN PAD-B. ALIGN MESA RIDGE & NORTH SKY.",
         trigger: { type: "LAND_PAD", padIndex: 1 },
         commOnClear: "[POD-01] MESA BEARING + UMA/CAS LOCKED. OUTER BELT VECTOR FOUND.",
         clueLog: "LOG-1B [MARS]: 卓状台地（メサ）の段丘シルエットと北天星座（UMA / CAS）の方位差を180度反転鍵で復号。先行機の最終離脱ベクトルが外縁の高重力源へ向かっていることを確認。"
       },
      {
         id: "c1_titan_sky",
         env: "TITAN",
         requires: ["c1_moon_hold"],
         title: "ABOVE THE HAZE",
         brief: "3:TITAN PAD-A 着陸 -> 高度190mで[STAR: GUIDE] -> PAD-B 着陸",
         commOnEnter: "[MISSION CTRL] 3:TITAN: LAND ON PAD-A FIRST TO CHECK SURFACE HAZE.",
         trigger: { type: "PAD_ASCENT_PAD", startPadIndex: 0, minAlt: 190, endPadIndex: 1 },
         commOnStep1: "[POD-01] PAD-A HAZE TOO THICK FOR STARS. CLIMB >190M & SET [STAR: GUIDE].",
         commOnStep2: "[POD-01] CLOUD TOP BREACHED! SUMMER TRIANGLE LOCKED -> DESCEND TO PAD-B.",
         commOnClear: "[POD-01] PAD-B TOUCHDOWN. OBJECT-9X COORDS VERIFIED.",
         clueLog: "LOG-1C [TITAN]: 地表 PAD-A では濃密ヘイズに阻まれ天測不能だったが、母艦(150m)を超える高度190mで [STAR: GUIDE] を点灯し夏の大三角（CYG / LYR / AQL）から天測交点を逆算。PAD-B 着陸で座標 OBJECT-9X を確定したものの、全天測ログの時刻印が完全一致する異常が残った。"
       }
     ]
   });
})();

