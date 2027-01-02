window.LexiApp = window.LexiApp || {};

/* ==========================================================================
   Study Master Academy v2.0 — 16 Engineering Calculators (Pure Math Engine)
   Every calculator enforces input validation, SI units, exact formula,
   physical assumptions, and engineering limitations.
   ========================================================================== */
(function () {
  const E24 = [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91];
  function nearestE24Up(ohms) {
    if (!Number.isFinite(ohms) || ohms <= 0) return 0;
    const exp = Math.floor(Math.log10(ohms));
    const base = Math.pow(10, exp - 1);
    const norm = ohms / base;
    for (const v of E24) {
      if (v >= norm - 1e-9) return v * base;
    }
    return 10 * Math.pow(10, exp);
  }

  function fmt(n, digits) {
    if (!Number.isFinite(n)) return '—';
    const d = digits != null ? digits : 3;
    const abs = Math.abs(n);
    if (abs === 0) return '0';
    if (abs >= 1e6) return (n / 1e6).toFixed(2) + ' M';
    if (abs >= 1e3) return (n / 1e3).toFixed(2) + ' k';
    if (abs < 1e-3) return n.toExponential(2);
    return Number(n.toFixed(d)).toString();
  }

  function pos(v, name) {
    const n = Number(v);
    if (!Number.isFinite(n) || n <= 0) return { err: `${name} phải là số dương (> 0).` };
    return { val: n };
  }

  function nonNeg(v, name) {
    const n = Number(v);
    if (!Number.isFinite(n) || n < 0) return { err: `${name} phải là số không âm (≥ 0).` };
    return { val: n };
  }

  const COLOR_DIGITS = [
    { name: 'Đen (0)', val: 0, mult: 1, tol: null, hex: '#1e293b' },
    { name: 'Nâu (1)', val: 1, mult: 10, tol: 1, hex: '#78350f' },
    { name: 'Đỏ (2)', val: 2, mult: 100, tol: 2, hex: '#dc2626' },
    { name: 'Cam (3)', val: 3, mult: 1e3, tol: null, hex: '#ea580c' },
    { name: 'Vàng (4)', val: 4, mult: 1e4, tol: null, hex: '#eab308' },
    { name: 'Lục (5)', val: 5, mult: 1e5, tol: 0.5, hex: '#16a34a' },
    { name: 'Lam (6)', val: 6, mult: 1e6, tol: 0.25, hex: '#2563eb' },
    { name: 'Tím (7)', val: 7, mult: 1e7, tol: 0.1, hex: '#7c3aed' },
    { name: 'Xám (8)', val: 8, mult: 1e8, tol: 0.05, hex: '#64748b' },
    { name: 'Trắng (9)', val: 9, mult: 1e9, tol: null, hex: '#e2e8f0' }
  ];

  const TOL_OPTIONS = [
    { label: 'Vàng kim (±5%)', value: '5' },
    { label: 'Bạc (±10%)', value: '10' },
    { label: 'Nâu (±1%)', value: '1' },
    { label: 'Đỏ (±2%)', value: '2' },
    { label: 'Lục (±0.5%)', value: '0.5' },
    { label: 'Lam (±0.25%)', value: '0.25' },
    { label: 'Tím (±0.1%)', value: '0.1' }
  ];

  const CALCULATORS = [
    {
      id: 'ohms-law',
      group: 'Electrical',
      icon: '⚡',
      title: '1. Ohm’s Law Calculator',
      formula: 'V = I × R  |  I = V / R  |  R = V / I  |  P = V × I',
      assumptions: 'Tải thuần trở tuyến tính, dòng một chiều (DC) hoặc giá trị hiệu dụng (RMS) với hệ số công suất = 1.',
      limitations: 'Không áp dụng trực tiếp cho linh kiện phi tuyến (Diode, LED, MOSFET vùng bão hòa) hoặc tải cảm/dung xoay chiều khi chưa tính trở kháng phức Z.',
      inputs: [
        { key: 'mode', label: 'Đại lượng cần tìm', type: 'select', default: 'I', options: [{ value: 'I', label: 'Tìm Dòng I (A) từ V & R' }, { value: 'V', label: 'Tìm Áp V (V) từ I & R' }, { value: 'R', label: 'Tìm Trở R (Ω) từ V & I' }] },
        { key: 'a', label: 'Giá trị 1 (V hoặc I)', type: 'number', default: 5, step: '0.1', unit: 'V / A' },
        { key: 'b', label: 'Giá trị 2 (R hoặc I)', type: 'number', default: 1000, step: '1', unit: 'Ω / A' }
      ],
      compute(v) {
        const p1 = pos(v.a, 'Giá trị 1'); if (p1.err) return { ok: false, error: p1.err };
        const p2 = pos(v.b, 'Giá trị 2'); if (p2.err) return { ok: false, error: p2.err };
        let V, I, R;
        if (v.mode === 'V') { I = p1.val; R = p2.val; V = I * R; }
        else if (v.mode === 'R') { V = p1.val; I = p2.val; R = V / I; }
        else { V = p1.val; R = p2.val; I = V / R; }
        const P = V * I;
        return {
          ok: true,
          metrics: [
            { label: 'Điện áp V', value: V.toFixed(4), unit: 'V' },
            { label: 'Dòng điện I', value: (I * 1000).toFixed(3), unit: 'mA', extra: `${I.toFixed(5)} A` },
            { label: 'Điện trở R', value: fmt(R, 2), unit: 'Ω' },
            { label: 'Công suất P', value: (P * 1000).toFixed(2), unit: 'mW', extra: `${P.toFixed(4)} W` }
          ],
          explanation: `Với V = ${V.toFixed(3)} V và R = ${R.toFixed(2)} Ω, dòng qua tải là ${(I * 1000).toFixed(2)} mA và công suất tỏa nhiệt ${(P * 1000).toFixed(2)} mW (nên chọn điện trở định mức tối thiểu ≥ ${(P * 2000).toFixed(1)} mW theo hệ số derating 2×).`
        };
      }
    },
    {
      id: 'power-calc',
      group: 'Electrical',
      icon: '🔋',
      title: '2. Power & Energy Calculator',
      formula: 'P = V × I = I² × R = V² / R  |  E (Wh) = P × t (h)',
      assumptions: 'Nguồn DC ổn định, hiệu suất truyền tải 100% tại điểm đo, tải liên tục trong thời gian t.',
      limitations: 'Với tải xung PWM hoặc tải đột biến (động cơ, radio TX), cần tính công suất trung bình theo duty cycle và kiểm tra công suất đỉnh riêng.',
      inputs: [
        { key: 'V', label: 'Điện áp V', type: 'number', default: 12, step: '0.1', unit: 'V' },
        { key: 'I', label: 'Dòng điện I', type: 'number', default: 0.5, step: '0.05', unit: 'A' },
        { key: 'hours', label: 'Thời gian hoạt động', type: 'number', default: 8, step: '0.5', unit: 'giờ' }
      ],
      compute(v) {
        const pV = pos(v.V, 'Điện áp V'); if (pV.err) return { ok: false, error: pV.err };
        const pI = pos(v.I, 'Dòng điện I'); if (pI.err) return { ok: false, error: pI.err };
        const pH = nonNeg(v.hours, 'Thời gian'); if (pH.err) return { ok: false, error: pH.err };
        const P = pV.val * pI.val;
        const R = pV.val / pI.val;
        const Wh = P * pH.val;
        const mAh = pI.val * 1000 * pH.val;
        return {
          ok: true,
          metrics: [
            { label: 'Công suất P', value: P.toFixed(3), unit: 'W' },
            { label: 'Trở kháng tương đương', value: R.toFixed(2), unit: 'Ω' },
            { label: 'Năng lượng tiêu thụ', value: Wh.toFixed(2), unit: 'Wh' },
            { label: 'Dung lượng pin cần (tại V)', value: mAh.toFixed(0), unit: 'mAh' }
          ],
          explanation: `Tải tiêu thụ ${P.toFixed(2)} W liên tục; trong ${pH.val} giờ cần tối thiểu ${Wh.toFixed(2)} Wh (~${mAh.toFixed(0)} mAh ở ${pV.val} V, chưa tính hiệu suất bộ đổi nguồn và độ xả sâu DoD của pin).`
        };
      }
    },
    {
      id: 'voltage-divider',
      group: 'Electrical',
      icon: '🔀',
      title: '3. Voltage Divider (Unloaded & Loaded)',
      formula: 'V_out = V_in × R2 / (R1 + R2)  |  R2_eff = (R2 × R_load) / (R2 + R_load)',
      assumptions: 'Điện trở lý tưởng sai số 0% khi tính danh định; nguồn Vin có nội trở không đáng kể so với R1 + R2.',
      limitations: 'KHÔNG dùng mạch cầu phân áp để cấp nguồn tải dòng lớn (sụt áp mạnh & hao nhiệt). Khi nối vào chân ADC STM32, giữ R_th = R1‖R2 ≤ 10 kΩ (hoặc thêm tụ 10–100 nF) để tránh sai số lấy mẫu.',
      inputs: [
        { key: 'Vin', label: 'Điện áp vào Vin', type: 'number', default: 12, step: '0.1', unit: 'V' },
        { key: 'R1', label: 'Điện trở trên R1', type: 'number', default: 30000, step: '100', unit: 'Ω' },
        { key: 'R2', label: 'Điện trở dưới R2', type: 'number', default: 10000, step: '100', unit: 'Ω' },
        { key: 'Rload', label: 'Trở tải R_load (0 = không tải)', type: 'number', default: 100000, step: '1000', unit: 'Ω' }
      ],
      compute(v) {
        const vin = pos(v.Vin, 'Vin'); if (vin.err) return { ok: false, error: vin.err };
        const r1 = pos(v.R1, 'R1'); if (r1.err) return { ok: false, error: r1.err };
        const r2 = pos(v.R2, 'R2'); if (r2.err) return { ok: false, error: r2.err };
        const rl = nonNeg(v.Rload, 'R_load'); if (rl.err) return { ok: false, error: rl.err };
        const vUnloaded = vin.val * (r2.val / (r1.val + r2.val));
        const r2Eff = rl.val > 0 ? (r2.val * rl.val) / (r2.val + rl.val) : r2.val;
        const vLoaded = vin.val * (r2Eff / (r1.val + r2Eff));
        const iDiv = vin.val / (r1.val + r2Eff);
        const rTh = (r1.val * r2.val) / (r1.val + r2.val);
        const loadingErr = vUnloaded > 0 ? ((vUnloaded - vLoaded) / vUnloaded) * 100 : 0;
        return {
          ok: true,
          metrics: [
            { label: 'V_out (không tải)', value: vUnloaded.toFixed(4), unit: 'V' },
            { label: 'V_out (có R_load)', value: vLoaded.toFixed(4), unit: 'V', status: loadingErr > 5 ? 'warn' : 'ok' },
            { label: 'Trở kháng Thevenin R_th', value: fmt(rTh, 1), unit: 'Ω', status: rTh > 10000 ? 'warn' : 'ok' },
            { label: 'Dòng tĩnh cầu phân áp', value: (iDiv * 1000).toFixed(3), unit: 'mA', extra: `Sai số tải: -${loadingErr.toFixed(2)}%` }
          ],
          explanation: `Tải R_load làm sụt V_out ${loadingErr.toFixed(2)}%. Trở kháng nguồn nhìn từ chân ADC là R_th = ${fmt(rTh, 1)} Ω${rTh > 10000 ? ' (> 10 kΩ: nên tăng thời gian lấy mẫu ADC hoặc thêm Op-Amp buffer)' : ' (an toàn cho ngõ vào ADC MCU)'}.`
        };
      }
    },
    {
      id: 'rc-filter',
      group: 'Electrical',
      icon: '〰',
      title: '4. RC Time Constant & Low-Pass Filter',
      formula: 'τ = R × C  |  f_c = 1 / (2π × R × C)  |  t_99% ≈ 5τ',
      assumptions: 'Mạch RC bậc 1 lý tưởng, trở kháng nguồn << R và trở kháng tải >> R.',
      limitations: 'Độ dốc suy giảm chỉ -20 dB/decade (-6 dB/octave). Nếu tải sau mạch có trở kháng thấp, tần số cắt thực tế sẽ dịch lên cao.',
      inputs: [
        { key: 'R', label: 'Điện trở R', type: 'number', default: 10000, step: '100', unit: 'Ω' },
        { key: 'C_nF', label: 'Tụ điện C', type: 'number', default: 100, step: '1', unit: 'nF' }
      ],
      compute(v) {
        const r = pos(v.R, 'R'); if (r.err) return { ok: false, error: r.err };
        const cNf = pos(v.C_nF, 'C (nF)'); if (cNf.err) return { ok: false, error: cNf.err };
        const C = cNf.val * 1e-9;
        const tau = r.val * C;
        const fc = 1 / (2 * Math.PI * tau);
        return {
          ok: true,
          metrics: [
            { label: 'Hằng số thời gian τ (63.2%)', value: (tau * 1000).toFixed(4), unit: 'ms' },
            { label: 'Thời gian ổn định 5τ (99.3%)', value: (tau * 5000).toFixed(3), unit: 'ms' },
            { label: 'Tần số cắt -3dB (f_c)', value: fc >= 1000 ? (fc / 1000).toFixed(3) : fc.toFixed(2), unit: fc >= 1000 ? 'kHz' : 'Hz' },
            { label: 'Độ lệch pha tại f_c', value: '-45.0', unit: '°' }
          ],
          explanation: `Tín hiệu ở tần số f_c bị suy giảm -3 dB (còn 70.7% biên độ). Dùng tốt cho chống dội nút nhấn (chọn 5τ ≈ 10–30 ms) hoặc lọc nhiễu chống răng cưa trước ADC.`
        };
      }
    },
    {
      id: 'capacitor-calc',
      group: 'Electrical',
      icon: '🧲',
      title: '5. Capacitor Energy, Charge & Reactance',
      formula: 'Q = C × V  |  E = ½ × C × V²  |  X_C = 1 / (2π × f × C)',
      assumptions: 'Tụ điện lý tưởng (bỏ qua ESR, ESL và suy giảm điện dung theo DC bias của tụ gốm X5R/X7R).',
      limitations: 'Ở tần số cao (> MHz), cảm kháng ký sinh ESL làm tụ chuyển sang tính cảm sau tần số tự cộng hưởng (SRF). Tụ gốm Class II mất 30–60% điện dung gần điện áp định mức.',
      inputs: [
        { key: 'C_uF', label: 'Điện dung C', type: 'number', default: 100, step: '1', unit: 'µF' },
        { key: 'V', label: 'Điện áp nạp V', type: 'number', default: 12, step: '0.5', unit: 'V' },
        { key: 'f', label: 'Tần số tín hiệu f', type: 'number', default: 1000, step: '10', unit: 'Hz' }
      ],
      compute(v) {
        const cUf = pos(v.C_uF, 'C (µF)'); if (cUf.err) return { ok: false, error: cUf.err };
        const volt = pos(v.V, 'V'); if (volt.err) return { ok: false, error: volt.err };
        const freq = pos(v.f, 'f'); if (freq.err) return { ok: false, error: freq.err };
        const C = cUf.val * 1e-6;
        const Q = C * volt.val;
        const E = 0.5 * C * volt.val * volt.val;
        const Xc = 1 / (2 * Math.PI * freq.val * C);
        return {
          ok: true,
          metrics: [
            { label: 'Điện tích Q', value: (Q * 1000).toFixed(3), unit: 'mC' },
            { label: 'Năng lượng tích trữ E', value: (E * 1000).toFixed(3), unit: 'mJ' },
            { label: 'Dung kháng X_C tại f', value: Xc.toFixed(4), unit: 'Ω' },
            { label: 'Điện áp tụ khuyến nghị (≥1.5×)', value: (volt.val * 1.5).toFixed(1), unit: 'V' }
          ],
          explanation: `Tại ${freq.val} Hz, dung kháng lý tưởng X_C = ${Xc.toFixed(3)} Ω. Với mạch nguồn thực tế luôn chọn định mức áp tụ ≥ ${(volt.val * 1.5).toFixed(1)} V để tránh giảm điện dung do DC bias.`
        };
      }
    },
    {
      id: 'resistor-color',
      group: 'Electrical',
      icon: '🎨',
      title: '6. Resistor Color Code Decoder (4 & 5 Band)',
      formula: '4 vòng: (D1×10 + D2) × 10^M ± Tol  |  5 vòng: (D1×100 + D2×10 + D3) × 10^M ± Tol',
      assumptions: 'Theo tiêu chuẩn quốc tế IEC 60062 cho điện trở xuyên lỗ (axial through-hole).',
      limitations: 'Không bao gồm vòng hệ số nhiệt độ (TCR, vòng thứ 6). Điện trở SMD sử dụng mã số 3/4 chữ số hoặc EIA-96.',
      inputs: [
        { key: 'bands', label: 'Số vòng màu', type: 'select', default: '4', options: [{ value: '4', label: '4 vòng (phổ thông ±5%)' }, { value: '5', label: '5 vòng (chính xác ±1%)' }] },
        { key: 'd1', label: 'Vòng 1 (chữ số 1)', type: 'select', default: '1', options: COLOR_DIGITS.slice(1).map((c) => ({ value: String(c.val), label: c.name })) },
        { key: 'd2', label: 'Vòng 2 (chữ số 2)', type: 'select', default: '0', options: COLOR_DIGITS.map((c) => ({ value: String(c.val), label: c.name })) },
        { key: 'd3', label: 'Vòng 3 (chỉ dùng cho 5 vòng)', type: 'select', default: '0', options: COLOR_DIGITS.map((c) => ({ value: String(c.val), label: c.name })) },
        { key: 'mult', label: 'Vòng hệ số nhân', type: 'select', default: '2', options: COLOR_DIGITS.slice(0, 8).map((c) => ({ value: String(c.val), label: `${c.name} (×10^${c.val})` })) },
        { key: 'tol', label: 'Vòng sai số', type: 'select', default: '1', options: TOL_OPTIONS }
      ],
      compute(v) {
        const b = Number(v.bands) === 5 ? 5 : 4;
        const d1 = Number(v.d1) || 0;
        const d2 = Number(v.d2) || 0;
        const d3 = Number(v.d3) || 0;
        const mult = Math.pow(10, Number(v.mult) || 0);
        const tol = Number(v.tol) || 5;
        const base = b === 5 ? (d1 * 100 + d2 * 10 + d3) : (d1 * 10 + d2);
        const ohms = base * mult;
        const minR = ohms * (1 - tol / 100);
        const maxR = ohms * (1 + tol / 100);
        return {
          ok: true,
          metrics: [
            { label: 'Giá trị danh định', value: fmt(ohms, 2), unit: 'Ω' },
            { label: 'Sai số', value: `±${tol}`, unit: '%' },
            { label: 'Giá trị nhỏ nhất', value: fmt(minR, 2), unit: 'Ω' },
            { label: 'Giá trị lớn nhất', value: fmt(maxR, 2), unit: 'Ω' }
          ],
          explanation: `Điện trở ${b} vòng màu có giá trị ${fmt(ohms, 2)} Ω ±${tol}%, hợp lệ khi đo thực tế bằng đồng hồ vạn năng nằm trong dải [${fmt(minR, 2)} Ω .. ${fmt(maxR, 2)} Ω].`
        };
      }
    },
    {
      id: 'led-resistor',
      group: 'Electrical',
      icon: '💡',
      title: '7. LED Current-Limiting Resistor',
      formula: 'R = (V_s − N × V_f) / I_f  |  P_R = I_f² × R',
      assumptions: 'Các LED mắc nối tiếp có cùng điện áp thuận V_f và dòng I_f; nguồn áp V_s ổn định.',
      limitations: 'Không áp dụng cho LED công suất cao (> 100 mA) — LED công suất cần driver ổn dòng (constant-current buck/boost) vì V_f giảm theo nhiệt độ gây trôi dòng (thermal runaway).',
      inputs: [
        { key: 'Vs', label: 'Điện áp nguồn Vs', type: 'number', default: 5, step: '0.1', unit: 'V' },
        { key: 'Vf', label: 'Điện áp thuận 1 LED (Vf)', type: 'number', default: 2.0, step: '0.1', unit: 'V' },
        { key: 'N', label: 'Số LED mắc nối tiếp', type: 'number', default: 1, step: '1', unit: 'LED' },
        { key: 'If_mA', label: 'Dòng LED mục tiêu If', type: 'number', default: 10, step: '1', unit: 'mA' }
      ],
      compute(v) {
        const vs = pos(v.Vs, 'Vs'); if (vs.err) return { ok: false, error: vs.err };
        const vf = pos(v.Vf, 'Vf'); if (vf.err) return { ok: false, error: vf.err };
        const n = pos(v.N, 'Số LED'); if (n.err) return { ok: false, error: n.err };
        const ifmA = pos(v.If_mA, 'If'); if (ifmA.err) return { ok: false, error: ifmA.err };
        const vDrop = vs.val - n.val * vf.val;
        if (vDrop <= 0) return { ok: false, error: `Nguồn Vs (${vs.val} V) phải lớn hơn tổng điện áp thuận N×Vf (${(n.val * vf.val).toFixed(2)} V).` };
        const If = ifmA.val / 1000;
        const R = vDrop / If;
        const stdR = nearestE24Up(R);
        const actualIf = (vDrop / stdR) * 1000;
        const P = (actualIf / 1000) * (actualIf / 1000) * stdR;
        const pkg = P * 2 <= 0.0625 ? '0402 (1/16 W)' : P * 2 <= 0.1 ? '0603 (1/10 W)' : P * 2 <= 0.125 ? '0805 (1/8 W)' : P * 2 <= 0.25 ? '1206 / 0.25 W' : '≥ 0.5 W';
        return {
          ok: true,
          metrics: [
            { label: 'Điện trở lý thuyết', value: R.toFixed(1), unit: 'Ω' },
            { label: 'Điện trở chuẩn E24 gợi ý', value: fmt(stdR, 1), unit: 'Ω' },
            { label: 'Dòng thực tế với E24', value: actualIf.toFixed(2), unit: 'mA' },
            { label: 'Công suất tỏa nhiệt trên R', value: (P * 1000).toFixed(2), unit: 'mW', extra: `Gói gợi ý: ${pkg}` }
          ],
          explanation: `Chọn điện trở E24 gần nhất ≥ lý thuyết là ${fmt(stdR, 1)} Ω cho dòng ${actualIf.toFixed(2)} mA (nhớ kiểm tra giới hạn dòng chân GPIO MCU — thường ≤ 8–20 mA/chân).`
        };
      }
    },
    {
      id: 'mosfet-loss',
      group: 'Power',
      icon: '🔥',
      title: '8. MOSFET Conduction & Switching Power Loss',
      formula: 'P_cond = I_rms² × R_DS(on)  |  P_sw ≈ ½ × V_DS × I_load × (t_r + t_f) × f_sw',
      assumptions: 'Dạng sóng chuyển mạch tuyến tính hóa tam giác (Infineon AN-2012-03), bỏ qua tổn hao hồi phục ngược body diode (Q_rr) và tổn hao lái gate (Q_g × V_gs × f_sw).',
      limitations: 'R_DS(on) tăng 1.4×–1.8× khi nhiệt độ mối nối T_j tăng từ 25 °C lên 125 °C — luôn nhân hệ số nhiệt trước khi nhập R_DS(on) nóng.',
      inputs: [
        { key: 'Irms', label: 'Dòng hiệu dụng I_rms', type: 'number', default: 5, step: '0.5', unit: 'A' },
        { key: 'Rdson_mOhm', label: 'R_DS(on) ở nhiệt độ nóng', type: 'number', default: 25, step: '1', unit: 'mΩ' },
        { key: 'Vds', label: 'Điện áp chuyển mạch V_DS', type: 'number', default: 24, step: '1', unit: 'V' },
        { key: 'fsw_kHz', label: 'Tần số chuyển mạch f_sw', type: 'number', default: 50, step: '5', unit: 'kHz' },
        { key: 'tr_tf_ns', label: 'Tổng thời gian chuyển (t_r + t_f)', type: 'number', default: 60, step: '5', unit: 'ns' },
        { key: 'RthJA', label: 'Trở nhiệt R_θJA', type: 'number', default: 50, step: '5', unit: '°C/W' }
      ],
      compute(v) {
        const i = pos(v.Irms, 'I_rms'); if (i.err) return { ok: false, error: i.err };
        const r = pos(v.Rdson_mOhm, 'R_DS(on)'); if (r.err) return { ok: false, error: r.err };
        const vds = pos(v.Vds, 'V_DS'); if (vds.err) return { ok: false, error: vds.err };
        const f = nonNeg(v.fsw_kHz, 'f_sw'); if (f.err) return { ok: false, error: f.err };
        const t = nonNeg(v.tr_tf_ns, 't_r + t_f'); if (t.err) return { ok: false, error: t.err };
        const rth = pos(v.RthJA, 'R_θJA'); if (rth.err) return { ok: false, error: rth.err };
        const Pcond = i.val * i.val * (r.val * 1e-3);
        const Psw = 0.5 * vds.val * i.val * (t.val * 1e-9) * (f.val * 1e3);
        const Ptot = Pcond + Psw;
        const dT = Ptot * rth.val;
        const Tj = 25 + dT;
        return {
          ok: true,
          metrics: [
            { label: 'Tổn hao dẫn P_cond', value: Pcond.toFixed(3), unit: 'W' },
            { label: 'Tổn hao chuyển mạch P_sw', value: Psw.toFixed(3), unit: 'W' },
            { label: 'Tổng công suất tỏa nhiệt', value: Ptot.toFixed(3), unit: 'W' },
            { label: 'Nhiệt độ mối nối ước tính T_j (T_a=25°C)', value: Tj.toFixed(1), unit: '°C', status: Tj > 110 ? 'warn' : 'ok', extra: `ΔT = +${dT.toFixed(1)} °C` }
          ],
          explanation: `Tổng tổn hao ${Ptot.toFixed(3)} W (${Psw > Pcond ? 'chiếm ưu thế bởi chuyển mạch — cần giảm điện trở gate R_g hoặc giảm f_sw' : 'chiếm ưu thế bởi dẫn — chọn MOSFET R_DS(on) nhỏ hơn'}).${Tj > 110 ? ' CẢNH BÁO: T_j vượt 110 °C, cần tản nhiệt hoặc mở rộng vùng đồng PCB!' : ''}`
        };
      }
    },
    {
      id: 'buck-converter',
      group: 'Power',
      icon: '📉',
      title: '9. Buck Converter Inductor & Output Cap (TI SLVA477B)',
      formula: 'D = V_out / V_in  |  L = V_out × (V_in − V_out) / (ΔI_L × f_sw × V_in)  |  C_out ≥ ΔI_L / (8 × f_sw × ΔV_out)',
      assumptions: 'Chế độ dẫn liên tục (CCM), bỏ qua sụt áp MOSFET/diode khi ước lượng chu kỳ D, tụ ngõ ra gốm ESR thấp (theo TI App Note SLVA477B).',
      limitations: 'Chưa cộng thành phần gợn do ESR tụ điện (ΔV_ESR = ΔI_L × ESR). Luôn chọn dòng bão hòa cuộn cảm I_sat ≥ 1.3 × (I_out + ΔI_L/2).',
      inputs: [
        { key: 'Vin', label: 'Điện áp vào Vin', type: 'number', default: 12, step: '0.5', unit: 'V' },
        { key: 'Vout', label: 'Điện áp ra Vout', type: 'number', default: 3.3, step: '0.1', unit: 'V' },
        { key: 'Iout', label: 'Dòng tải tối đa Iout', type: 'number', default: 2, step: '0.1', unit: 'A' },
        { key: 'fsw_kHz', label: 'Tần số chuyển mạch f_sw', type: 'number', default: 500, step: '50', unit: 'kHz' },
        { key: 'ripplePct', label: 'Tỷ lệ gợn dòng cuộn cảm (20–40%)', type: 'number', default: 30, step: '5', unit: '%' },
        { key: 'vRipple_mV', label: 'Gợn áp cho phép ΔV_out', type: 'number', default: 30, step: '5', unit: 'mV' }
      ],
      compute(v) {
        const vin = pos(v.Vin, 'Vin'); if (vin.err) return { ok: false, error: vin.err };
        const vout = pos(v.Vout, 'Vout'); if (vout.err) return { ok: false, error: vout.err };
        const iout = pos(v.Iout, 'Iout'); if (iout.err) return { ok: false, error: iout.err };
        const fsw = pos(v.fsw_kHz, 'f_sw'); if (fsw.err) return { ok: false, error: fsw.err };
        const rip = pos(v.ripplePct, 'Gợn dòng %'); if (rip.err) return { ok: false, error: rip.err };
        const vrip = pos(v.vRipple_mV, 'ΔV_out'); if (vrip.err) return { ok: false, error: vrip.err };
        if (vout.val >= vin.val) return { ok: false, error: 'Mạch hạ áp Buck yêu cầu Vin > Vout.' };
        const D = vout.val / vin.val;
        const dIL = iout.val * (rip.val / 100);
        const L_H = (vout.val * (vin.val - vout.val)) / (dIL * (fsw.val * 1e3) * vin.val);
        const Ipeak = iout.val + dIL / 2;
        const Cout_F = dIL / (8 * (fsw.val * 1e3) * (vrip.val * 1e-3));
        return {
          ok: true,
          metrics: [
            { label: 'Chu kỳ nhiệm vụ D', value: (D * 100).toFixed(1), unit: '%' },
            { label: 'Cuộn cảm tối thiểu L', value: (L_H * 1e6).toFixed(2), unit: 'µH' },
            { label: 'Dòng đỉnh I_peak (chọn I_sat ≥ 1.3×)', value: Ipeak.toFixed(2), unit: 'A', extra: `I_sat gợi ý ≥ ${(Ipeak * 1.3).toFixed(2)} A` },
            { label: 'Tụ ngõ ra tối thiểu C_out (ideal ESR)', value: (Cout_F * 1e6).toFixed(1), unit: 'µF' }
          ],
          explanation: `Với ΔI_L = ${dIL.toFixed(2)} A ở ${fsw.val} kHz, chọn cuộn cảm chuẩn ≥ ${(L_H * 1e6).toFixed(1)} µH có dòng bão hòa I_sat ≥ ${(Ipeak * 1.3).toFixed(2)} A và tụ gốm X7R (tính cả suy hao DC bias).`
        };
      }
    },
    {
      id: 'voltage-drop',
      group: 'Power',
      icon: '🔌',
      title: '10. Cable / Bus Voltage Drop Calculator',
      formula: 'R_total = ρ × (2 × L) / A  |  V_drop = I × R_total  |  %Drop = (V_drop / V_sys) × 100%',
      assumptions: 'Dây dẫn đồng ủ ở 20 °C (ρ = 0.01724 Ω·mm²/m), mạch DC 2 dây đi và về (nhân 2×L).',
      limitations: 'Điện trở đồng tăng ~0.39%/°C khi nóng lên; không tính hiệu ứng bề mặt (skin effect) ở tần số AC cao.',
      inputs: [
        { key: 'Vsys', label: 'Điện áp hệ thống V_sys', type: 'number', default: 12, step: '0.5', unit: 'V' },
        { key: 'I', label: 'Dòng tải I', type: 'number', default: 3, step: '0.5', unit: 'A' },
        { key: 'L', label: 'Chiều dài 1 chiều L', type: 'number', default: 2, step: '0.5', unit: 'm' },
        { key: 'A', label: 'Tiết diện dây đồng A', type: 'number', default: 0.5, step: '0.1', unit: 'mm²' }
      ],
      compute(v) {
        const vs = pos(v.Vsys, 'V_sys'); if (vs.err) return { ok: false, error: vs.err };
        const i = pos(v.I, 'Dòng I'); if (i.err) return { ok: false, error: i.err };
        const l = pos(v.L, 'Chiều dài L'); if (l.err) return { ok: false, error: l.err };
        const a = pos(v.A, 'Tiết diện A'); if (a.err) return { ok: false, error: a.err };
        const rho = 0.01724;
        const Rtot = rho * (2 * l.val) / a.val;
        const Vdrop = i.val * Rtot;
        const pct = (Vdrop / vs.val) * 100;
        const Ploss = i.val * Vdrop;
        return {
          ok: true,
          metrics: [
            { label: 'Tổng điện trở 2 chiều', value: Rtot.toFixed(4), unit: 'Ω' },
            { label: 'Điện áp sụt trên dây', value: Vdrop.toFixed(3), unit: 'V', status: pct > 3 ? 'warn' : 'ok' },
            { label: 'Tỷ lệ sụt áp', value: pct.toFixed(2), unit: '%', status: pct > 3 ? 'warn' : 'ok' },
            { label: 'Công suất hao phí trên dây', value: Ploss.toFixed(3), unit: 'W' }
          ],
          explanation: `Sụt áp ${pct.toFixed(2)}% (${pct <= 3 ? 'đạt chuẩn khuyến nghị ≤ 3% cho mạch nguồn DC' : 'VƯỢT 3% — nên tăng tiết diện dây hoặc rút ngắn chiều dài'}).`
        };
      }
    },
    {
      id: 'pcb-trace-width',
      group: 'PCB',
      icon: '📏',
      title: '11. PCB Trace Width Estimator (IPC-2221A)',
      formula: 'A [mil²] = (I / (k × ΔT^0.44))^(1/0.725)  |  W [mil] = A / (1.378 × oz)',
      assumptions: 'Công thức thực nghiệm IPC-2221A: k = 0.048 (lớp ngoài), k = 0.024 (lớp trong), nhiệt độ môi trường 25 °C, không có mặt đồng tản nhiệt liền kề.',
      limitations: 'IPC-2221A có tính bảo thủ cao (đặc biệt cho lớp trong); với mạch công suất mật độ cao nên đối chiếu thêm IPC-2152 (xét độ dày FR-4 và mặt phẳng đồng).',
      inputs: [
        { key: 'I', label: 'Dòng điện tối đa I', type: 'number', default: 2, step: '0.2', unit: 'A' },
        { key: 'oz', label: 'Độ dày đồng', type: 'select', default: '1', options: [{ value: '0.5', label: '0.5 oz (17.5 µm)' }, { value: '1', label: '1 oz (35 µm)' }, { value: '2', label: '2 oz (70 µm)' }] },
        { key: 'dT', label: 'Độ tăng nhiệt cho phép ΔT', type: 'number', default: 10, step: '5', unit: '°C' },
        { key: 'layer', label: 'Vị trí lớp mạch', type: 'select', default: 'ext', options: [{ value: 'ext', label: 'Lớp ngoài (Top/Bottom, k=0.048)' }, { value: 'int', label: 'Lớp trong (Inner, k=0.024)' }] }
      ],
      compute(v) {
        const i = pos(v.I, 'Dòng điện I'); if (i.err) return { ok: false, error: i.err };
        const oz = pos(v.oz, 'Độ dày đồng'); if (oz.err) return { ok: false, error: oz.err };
        const dt = pos(v.dT, 'ΔT'); if (dt.err) return { ok: false, error: dt.err };
        const k = v.layer === 'int' ? 0.024 : 0.048;
        const areaMil2 = Math.pow(i.val / (k * Math.pow(dt.val, 0.44)), 1 / 0.725);
        const wMil = areaMil2 / (1.378 * oz.val);
        const wMm = wMil * 0.0254;
        return {
          ok: true,
          metrics: [
            { label: 'Bề rộng đường mạch (mm)', value: wMm.toFixed(3), unit: 'mm' },
            { label: 'Bề rộng đường mạch (mil)', value: wMil.toFixed(1), unit: 'mil' },
            { label: 'Tiết diện đồng yêu cầu', value: areaMil2.toFixed(1), unit: 'mil²' },
            { label: 'Loại lớp áp dụng', value: v.layer === 'int' ? 'Inner' : 'Outer', unit: `k=${k}` }
          ],
          explanation: `Để chịu dòng ${i.val} A với độ tăng nhiệt ≤ ${dt.val} °C trên đồng ${oz.val} oz (${v.layer === 'int' ? 'lớp trong' : 'lớp ngoài'}), đường mạch cần rộng tối thiểu ${wMm.toFixed(2)} mm (${wMil.toFixed(1)} mil).`
        };
      }
    },
    {
      id: 'uart-baud',
      group: 'MCU / Comm',
      icon: '📡',
      title: '12. UART Baud Rate & Framing Error %',
      formula: 'USARTDIV = f_PCLK / (OS × Baud)  |  Error% = |Baud_real − Baud_target| / Baud_target × 100%',
      assumptions: 'Khung 8N1 (10 bit/khung), bộ chia fractional USART (STM32) lấy mẫu 16× hoặc 8×.',
      limitations: 'Tổng sai số giữa bên phát + bên nhận (gồm cả sai số thạch anh/RC nội HSI ±1–2%) phải giữ dưới ~3% cho khung 10-bit để tránh Framing Error.',
      inputs: [
        { key: 'pclk_MHz', label: 'Clock ngoại vi f_PCLK', type: 'number', default: 72, step: '1', unit: 'MHz' },
        { key: 'baud', label: 'Tốc độ Baud mục tiêu', type: 'number', default: 115200, step: '9600', unit: 'bps' },
        { key: 'os', label: 'Hệ số lấy mẫu (Oversampling)', type: 'select', default: '16', options: [{ value: '16', label: 'OVER16 (chuẩn, chống nhiễu tốt)' }, { value: '8', label: 'OVER8 (tốc độ cao)' }] }
      ],
      compute(v) {
        const pclk = pos(v.pclk_MHz, 'f_PCLK'); if (pclk.err) return { ok: false, error: pclk.err };
        const baud = pos(v.baud, 'Baud'); if (baud.err) return { ok: false, error: baud.err };
        const os = Number(v.os) === 8 ? 8 : 16;
        const pclkHz = pclk.val * 1e6;
        const divIdeal = pclkHz / (os * baud.val);
        const brrInt = Math.max(1, Math.round(divIdeal * os));
        const actualBaud = pclkHz / brrInt;
        const errPct = (Math.abs(actualBaud - baud.val) / baud.val) * 100;
        const bytesPerSec = actualBaud / 10;
        return {
          ok: true,
          metrics: [
            { label: 'Thanh ghi BRR (thập phân)', value: String(brrInt), unit: `0x${brrInt.toString(16).toUpperCase()}` },
            { label: 'Baud thực tế', value: actualBaud.toFixed(1), unit: 'bps' },
            { label: 'Sai số Baud', value: errPct.toFixed(3), unit: '%', status: errPct > 2 ? 'warn' : 'ok' },
            { label: 'Thông lượng lý thuyết (8N1)', value: (bytesPerSec / 1024).toFixed(2), unit: 'KB/s' }
          ],
          explanation: `Sai số bộ chia là ${errPct.toFixed(3)}% (${errPct <= 2 ? 'an toàn cho UART 8N1' : 'CAO > 2% — cần đổi tốc độ Baud hoặc clock thạch anh ngoài HSE'}).`
        };
      }
    },
    {
      id: 'stm32-timer',
      group: 'MCU / Comm',
      icon: '⏱',
      title: '13. STM32 Timer PSC & ARR Calculator',
      formula: 'f_update = f_TIM / ((PSC + 1) × (ARR + 1))  |  0 ≤ PSC, ARR ≤ 65535 (16-bit)',
      assumptions: 'Timer 16-bit chế độ Upcounting chuẩn trên STM32 (lưu ý: nếu APB prescaler ≠ 1 thì f_TIM = 2 × f_APB!).',
      limitations: 'Với chu kỳ rất dài cần chọn Timer 32-bit (TIM2/TIM5 trên STM32F4) hoặc kết hợp bộ đếm mềm trong ISR.',
      inputs: [
        { key: 'ftim_MHz', label: 'Clock đầu vào Timer f_TIM', type: 'number', default: 72, step: '1', unit: 'MHz' },
        { key: 'fTarget_Hz', label: 'Tần số ngắt mong muốn f_update', type: 'number', default: 1000, step: '10', unit: 'Hz' }
      ],
      compute(v) {
        const ft = pos(v.ftim_MHz, 'f_TIM'); if (ft.err) return { ok: false, error: ft.err };
        const fu = pos(v.fTarget_Hz, 'f_update'); if (fu.err) return { ok: false, error: fu.err };
        const fHz = ft.val * 1e6;
        const totalTicks = Math.round(fHz / fu.val);
        if (totalTicks < 1) return { ok: false, error: 'Tần số mong muốn vượt quá f_TIM.' };
        // Choose PSC so ARR fits nicely within 16-bit (<= 65535)
        const pscPlus1 = Math.max(1, Math.ceil(totalTicks / 65536));
        if (pscPlus1 > 65536) return { ok: false, error: 'Tần số quá thấp cho Timer 16-bit (vượt 65536×65536 ticks) — hãy dùng Timer 32-bit.' };
        const arrPlus1 = Math.max(1, Math.round(totalTicks / pscPlus1));
        const psc = pscPlus1 - 1;
        const arr = Math.min(65535, arrPlus1 - 1);
        const fReal = fHz / ((psc + 1) * (arr + 1));
        const errPct = (Math.abs(fReal - fu.val) / fu.val) * 100;
        return {
          ok: true,
          metrics: [
            { label: 'Prescaler (PSC)', value: String(psc), unit: `(chia ${psc + 1})` },
            { label: 'Auto-Reload (ARR)', value: String(arr), unit: `(${arr + 1} ticks)` },
            { label: 'Tần số thực tế', value: fReal.toFixed(3), unit: 'Hz' },
            { label: 'Sai số tần số', value: errPct.toFixed(4), unit: '%', extra: `T = ${(1000 / fReal).toFixed(4)} ms` }
          ],
          explanation: `Cấu hình htim.Init.Prescaler = ${psc}; htim.Init.Period = ${arr}; (nhớ trừ 1 vì bộ đếm phần cứng đếm từ 0 đến ARR).`
        };
      }
    },
    {
      id: 'pwm-calc',
      group: 'MCU / Comm',
      icon: '📊',
      title: '14. PWM Frequency, Duty & Bit Resolution',
      formula: 'f_PWM = f_TIM / ((PSC+1)×(ARR+1))  |  Duty% = CCR / (ARR+1) × 100%  |  Bits = log₂(ARR+1)',
      assumptions: 'Chế độ Edge-aligned PWM Mode 1. (Chế độ Center-aligned có tần số bằng một nửa).',
      limitations: 'Tăng f_PWM làm giảm ARR nên giảm độ phân giải bit điều chỉnh độ rộng xung — đây là đánh đổi cốt lõi khi thiết kế điều khiển động cơ/nguồn số.',
      inputs: [
        { key: 'ftim_MHz', label: 'Clock Timer f_TIM', type: 'number', default: 84, step: '1', unit: 'MHz' },
        { key: 'psc', label: 'Prescaler (PSC)', type: 'number', default: 0, step: '1', unit: '' },
        { key: 'arr', label: 'Auto-Reload (ARR)', type: 'number', default: 4199, step: '10', unit: '' },
        { key: 'ccr', label: 'Capture/Compare (CCR)', type: 'number', default: 1050, step: '10', unit: '' }
      ],
      compute(v) {
        const ft = pos(v.ftim_MHz, 'f_TIM'); if (ft.err) return { ok: false, error: ft.err };
        const psc = nonNeg(v.psc, 'PSC'); if (psc.err) return { ok: false, error: psc.err };
        const arr = pos(v.arr, 'ARR'); if (arr.err) return { ok: false, error: arr.err };
        const ccr = nonNeg(v.ccr, 'CCR'); if (ccr.err) return { ok: false, error: ccr.err };
        const steps = arr.val + 1;
        const fPwm = (ft.val * 1e6) / ((psc.val + 1) * steps);
        const duty = Math.min(100, (ccr.val / steps) * 100);
        const bits = Math.log2(steps);
        return {
          ok: true,
          metrics: [
            { label: 'Tần số PWM (Edge-aligned)', value: fPwm >= 1000 ? (fPwm / 1000).toFixed(3) : fPwm.toFixed(2), unit: fPwm >= 1000 ? 'kHz' : 'Hz' },
            { label: 'Độ rộng xung (Duty Cycle)', value: duty.toFixed(2), unit: '%' },
            { label: 'Độ phân giải hiệu dụng', value: bits.toFixed(2), unit: 'bits', extra: `${steps} mức` },
            { label: 'Thời gian mức cao t_ON', value: ((duty / 100) * (1e6 / fPwm)).toFixed(2), unit: 'µs' }
          ],
          explanation: `Tần số PWM ${(fPwm / 1000).toFixed(2)} kHz (${fPwm >= 20000 ? 'trên ngưỡng nghe 20 kHz — động cơ chạy êm không rít' : 'dưới 20 kHz — có thể nghe tiếng rít trên cuộn dây động cơ'}) với độ phân giải ${bits.toFixed(1)} bit.`
        };
      }
    },
    {
      id: 'adc-resolution',
      group: 'MCU / Comm',
      icon: '📐',
      title: '15. ADC Resolution, LSB & Ideal SNR',
      formula: 'LSB = V_ref / (2^N − 1)  |  Code = round(V_in / LSB)  |  SNR_ideal = 6.02×N + 1.76 dB',
      assumptions: 'ADC SAR lý tưởng đơn cực (0 .. V_ref), chưa tính sai số Offset, Gain, INL/DNL và nhiễu nguồn VDDA.',
      limitations: 'Số bit hiệu dụng thực tế (ENOB) của ADC tích hợp trong MCU 12-bit thường đạt 10–11 bit do nhiễu số PCB và trở kháng nguồn tín hiệu.',
      inputs: [
        { key: 'Vref', label: 'Điện áp tham chiếu V_ref', type: 'number', default: 3.3, step: '0.1', unit: 'V' },
        { key: 'bits', label: 'Độ phân giải ADC', type: 'select', default: '12', options: [{ value: '8', label: '8-bit (255)' }, { value: '10', label: '10-bit (1023)' }, { value: '12', label: '12-bit (4095 · STM32)' }, { value: '16', label: '16-bit (65535)' }, { value: '24', label: '24-bit (Σ-Δ)' }] },
        { key: 'Vin', label: 'Điện áp đầu vào V_in', type: 'number', default: 1.65, step: '0.05', unit: 'V' }
      ],
      compute(v) {
        const vref = pos(v.Vref, 'V_ref'); if (vref.err) return { ok: false, error: vref.err };
        const bits = pos(v.bits, 'Số bit'); if (bits.err) return { ok: false, error: bits.err };
        const vin = nonNeg(v.Vin, 'V_in'); if (vin.err) return { ok: false, error: vin.err };
        if (vin.val > vref.val) return { ok: false, error: `V_in (${vin.val} V) vượt quá V_ref (${vref.val} V) — ADC sẽ bị bão hòa (clipping) hoặc hỏng chân nếu vượt VDD+0.3V!` };
        const maxCode = Math.pow(2, bits.val) - 1;
        const lsbV = vref.val / maxCode;
        const code = Math.round(vin.val / lsbV);
        const snr = 6.02 * bits.val + 1.76;
        return {
          ok: true,
          metrics: [
            { label: 'Bước lượng tử (1 LSB)', value: (lsbV * 1000).toFixed(4), unit: 'mV', extra: `${(lsbV * 1e6).toFixed(1)} µV` },
            { label: 'Mã số ADC (Decimal)', value: String(code), unit: `/ ${maxCode}` },
            { label: 'Mã số ADC (Hex)', value: `0x${code.toString(16).toUpperCase()}`, unit: '' },
            { label: 'SNR lý tưởng', value: snr.toFixed(1), unit: 'dB' }
          ],
          explanation: `Mỗi 1 bước ADC tương ứng ${(lsbV * 1000).toFixed(3)} mV. Để giữ sai số dưới ±0.5 LSB, nhiễu gợn trên đường VREF+/VDDA nên nhỏ hơn ${(lsbV * 500).toFixed(3)} mV.`
        };
      }
    },
    {
      id: 'can-bit-timing',
      group: 'MCU / Comm',
      icon: '🚘',
      title: '16. CAN Bus Bit Timing & Sample Point (CiA 301)',
      formula: 'Bitrate = f_CAN / (BRP × (1 + BS1 + BS2))  |  Sample Point = (1 + BS1) / (1 + BS1 + BS2) × 100%',
      assumptions: 'Chuẩn Bosch CAN 2.0B / bxCAN STM32 (SYNC_SEG cố định = 1 TQ; BS1 = 1..16 TQ; BS2 = 1..8 TQ; SJW ≤ BS2).',
      limitations: 'Mọi node trên cùng bus CAN phải dùng cùng Bitrate và khuyến nghị Sample Point trong vùng 75%–87.5% (CiA 301 khuyến nghị 87.5% cho ≤ 500 kbps). Chưa tính độ trễ lan truyền cáp dài > 40 m.',
      inputs: [
        { key: 'fcan_MHz', label: 'Clock CAN (APB1 f_CAN)', type: 'number', default: 36, step: '1', unit: 'MHz' },
        { key: 'bitrate_kbps', label: 'Tốc độ CAN mục tiêu', type: 'select', default: '500', options: [{ value: '125', label: '125 kbps' }, { value: '250', label: '250 kbps' }, { value: '500', label: '500 kbps (Automotive chuẩn)' }, { value: '1000', label: '1000 kbps (1 Mbps)' }] },
        { key: 'bs1', label: 'Time Segment 1 (BS1, 1–16 TQ)', type: 'number', default: 13, step: '1', unit: 'TQ' },
        { key: 'bs2', label: 'Time Segment 2 (BS2, 1–8 TQ)', type: 'number', default: 2, step: '1', unit: 'TQ' }
      ],
      compute(v) {
        const fc = pos(v.fcan_MHz, 'f_CAN'); if (fc.err) return { ok: false, error: fc.err };
        const br = pos(v.bitrate_kbps, 'Bitrate'); if (br.err) return { ok: false, error: br.err };
        const bs1 = Math.round(Number(v.bs1));
        const bs2 = Math.round(Number(v.bs2));
        if (bs1 < 1 || bs1 > 16 || bs2 < 1 || bs2 > 8) return { ok: false, error: 'bxCAN yêu cầu BS1 trong [1..16] và BS2 trong [1..8].' };
        const totalTq = 1 + bs1 + bs2;
        const brpIdeal = (fc.val * 1e6) / (br.val * 1e3 * totalTq);
        const brp = Math.max(1, Math.round(brpIdeal));
        const realBitrate = (fc.val * 1e6) / (brp * totalTq);
        const errPct = (Math.abs(realBitrate - br.val * 1e3) / (br.val * 1e3)) * 100;
        const spPct = ((1 + bs1) / totalTq) * 100;
        const spOk = spPct >= 75 && spPct <= 88.5;
        return {
          ok: true,
          metrics: [
            { label: 'Prescaler (BRP)', value: String(brp), unit: `(${totalTq} TQ/bit)` },
            { label: 'Bitrate thực tế', value: (realBitrate / 1000).toFixed(2), unit: 'kbps', status: errPct > 0.5 ? 'warn' : 'ok', extra: `Sai số: ${errPct.toFixed(3)}%` },
            { label: 'Điểm lấy mẫu (Sample Point)', value: spPct.toFixed(1), unit: '%', status: spOk ? 'ok' : 'warn' },
            { label: 'SJW khuyến nghị', value: String(Math.min(bs2, 2)), unit: 'TQ' }
          ],
          explanation: `Cấu hình STM32 bxCAN: Prescaler=${brp}, TimeSeg1=${bs1}TQ, TimeSeg2=${bs2}TQ, SyncJumpWidth=${Math.min(bs2, 2)}TQ → Sample Point ${spPct.toFixed(1)}% (${spOk ? 'chuẩn CiA 301 75%–87.5%' : 'NẰM NGOÀI vùng khuyến nghị 75%–87.5%, hãy điều chỉnh BS1/BS2'}).`
        };
      }
    }
  ];

  window.LexiApp.ENGINEERING_CALCULATORS = {
    calculators: CALCULATORS,
    nearestE24Up
  };
})();
