

(function () {
   window.PODSIM_SCENARIOS = window.PODSIM_SCENARIOS || [];

   window.PODSIM_SCENARIOS.push({
     id: "case02_chemistry",
     code: "CASE 02",
     title: "TEXTBOOK CHEMISTRY",
     summary: "火星とタイタンの両天体から検出された『系外起源の有機同位体比』と、不自然なほど誤差のない惑星化学データの正体を暴く。",
     introComm: "[MISSION CTRL] CASE 02 START. SURVEY 2:MARS OR 3:TITAN IN ANY ORDER.",
     finalComm: "[MOTHERSHIP] CASE 02 CLEARED. TELEMETRY FILTER BYPASSED. CHECK [LOG].",
     finalReport: "小謎解決: 月面での故障注入着陸により計器フィルタが剥がれ、火星の Fe2O3/ClO4- 値やタイタンの N2/CH4/C2H3CN 比率が自然測定値ではなく『1990年代の教科書理論テーブル』から注入されていた事実が判明。 / 残る違和感: 偽装された環境データの中で、OBJECT-9X 由来の炭素同位体比 (12C/13C) だけは実測の生パケットとして混入し続けている。なぜ母艦は偽の太陽系を見せているのか。",
     nodes: [
       {
         id: "c2_mars_compare",
         env: "MARS",
         requires: [],
         title: "PERCHLORATE ANOMALY",
         brief: "2:MARS の PAD-A と PAD-B の両方へ着陸し土壌を比較採取",
         commOnEnter: "[MISSION CTRL] 2:MARS: LAND ON BOTH PAD-A & PAD-B FOR SOIL COMPARISON.",
         trigger: { type: "COMPARE_PADS" },
         commOnClear: "[POD-01] SOIL COMPARED. ZERO NOISE IN Fe2O3/ClO4-, EXOTIC 12C/13C AT PAD-B.",
         clueLog: "LOG-2A [MARS]: 酸化鉄 (Fe2O3) と過塩素酸塩 (ClO4-) が支配的で本来有機物が分解される火星土壌において、PAD-B のみ系外起源の炭素同位体比 (12C/13C) を示す有機前駆体を検出。さらに背景土壌の測定値に自然界特有の誤差・ばらつきが一切存在しない。"
       },
       {
         id: "c2_titan_hold",
         env: "TITAN",
         requires: [],
         title: "SYNTHETIC HAZE",
         brief: "3:TITAN PAD-A に着陸し 3秒静止して大気有機成分を分析",
         commOnEnter: "[MISSION CTRL] 3:TITAN: HOLD ON PAD-A FOR 3.0S TO RUN MASS-SPEC.",
         trigger: { type: "HOLD_PAD", padIndex: 0, holdSec: 3.0 },
         commOnClear: "[POD-01] MASS-SPEC DONE. N2/CH4/C2H3CN EXACTLY MATCH 1990S TEXTBOOK.",
         clueLog: "LOG-2B [TITAN]: 窒素 (N2)・メタン (CH4)・アクリロニトリル (C2H3CN) の光化学組成比が、1990年代の理論モデル値と小数第4位まで完全一致している。自然大気ではあり得ない精度の一方で、ヘッダ裏に火星と同一の系外 12C/13C パケットが紛れ込んでいる。"
       },
       {
         id: "c2_moon_fault",
         env: "MOON",
         requires: ["c2_mars_compare", "c2_titan_hold"],
         title: "STRIP THE FILTER",
         brief: "1:MOON で [INJECT FAULT] 発生中に着陸し生テレメトリを抽出",
         commOnEnter: "[MISSION CTRL] 1:MOON: TRIGGER [INJECT FAULT] AND LAND TO BYPASS FILTER.",
         trigger: { type: "LAND_WITH_FAULT", padIndex: -1 },
         commOnClear: "[POD-01] RAW BUS EXPOSED. PLANETARY TABLES ARE SYNTHETIC INJECTIONS.",
         clueLog: "LOG-2C [MOON]: 意図的にシステム故障を注入した状態で着陸し、補正フィルタを強制バイパス。月・火星・タイタンの化学データは外部メモリから読み込まれた模擬テーブルであり、唯一の現実データは系外天体 OBJECT-9X からの有機スペクトル信号だけだった。"
       }
     ]
   });
})();

