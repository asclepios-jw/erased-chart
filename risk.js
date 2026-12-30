// 시점만 쓰는 모델. src/study.py의 times와 src/perturb.py의 로지스틱 회귀를 그대로 옮긴 것
// e: [항목 번호, 분, 값]. 값은 쓰지 않는다
function risk(e, LR, K = 37) { const c = new Float64Array(K * 4), f = new Float64Array(K).fill(2880), l = new Float64Array(K).fill(-1); for (const [p, t] of e) { c[p * 4 + (t < 360 ? 0 : t < 720 ? 1 : t < 1440 ? 2 : 3)]++; f[p] = Math.min(f[p], t); l[p] = Math.max(l[p], t); } let s = LR.b; for (let i = 0; i < K * 4; i++) s += LR.w[i] * Math.log1p(c[i]); for (let p = 0; p < K; p++) s += LR.w[K * 4 + p] * f[p] / 2880 + LR.w[K * 5 + p] * l[p] / 2880; return 1 / (1 + Math.exp(-s)); }
const FIRST_LAB = 14;
// 혈액 검사를 두 배로: 이어진 두 검사 사이마다 하나를 더. 절반으로: 하나 걸러 지운다
function twice(e) { const o = e.map(v => [...v]); for (let p = FIRST_LAB; p < 37; p++) { const r = e.filter(v => v[0] === p).sort((a, b) => a[1] - b[1]); for (let i = 1; i < r.length; i++) if (r[i][1] - r[i - 1][1] > 20) o.push([p, Math.floor((r[i][1] + r[i - 1][1]) / 2), r[i - 1][2], 1]); } return o; }
function halve(e) { const n = {}; return [...e].sort((a, b) => a[0] - b[0] || a[1] - b[1]).filter(v => v[0] < FIRST_LAB || (n[v[0]] = (n[v[0]] ?? -1) + 1) % 2 === 0); }
if (typeof module !== 'undefined') module.exports = { risk, twice, halve };
