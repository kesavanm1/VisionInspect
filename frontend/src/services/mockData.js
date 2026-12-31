/**
 * Placeholder / Sample Data for UI Demonstration Only.
 *
 * All statistics, bolt previews, and history entries below are strictly
 * placeholder UI records. No fake AI detections or bounding boxes are ever
 * drawn onto user-uploaded images.
 */

export const TOP_STATS = {
  totalDetected: 1428,
  passCount: 1316,
  failCount: 112,
  accuracy: 97.8,
  deltas: {
    total: '+8.4%',
    pass: '+6.1%',
    fail: '-2.3%',
    accuracy: '+0.4%',
  },
};

export const PLACEHOLDER_BOLT_SAMPLES = [
  {
    id: 'BLT-01',
    inspectionId: 'INS-2026-0412',
    name: 'M10 Hex Bolt (Sample)',
    status: 'PASS',
    view: 'Top View',
    od: '10.02',
    idDim: '8.36',
    hexSide: '9.81',
    tolerance: '±0.05 mm',
    time: '09:48:12',
    confidence: 99.1,
    notes: 'Placeholder preview: within ISO 4017 dimensional tolerance.',
  },
  {
    id: 'BLT-02',
    inspectionId: 'INS-2026-0411',
    name: 'M12 Hex Bolt (Sample)',
    status: 'FAIL',
    view: 'Side View',
    od: '12.19',
    idDim: '10.04',
    hexSide: '10.94',
    tolerance: '±0.05 mm',
    time: '09:44:05',
    confidence: 96.4,
    notes: 'Placeholder preview: OD exceeds upper tolerance limit (+0.19 mm).',
  },
  {
    id: 'BLT-03',
    inspectionId: 'INS-2026-0410',
    name: 'M8 Hex Bolt (Sample)',
    status: 'Bottom View',
    statusLabel: 'PASS',
    view: 'Bottom View',
    od: '7.99',
    idDim: '6.64',
    hexSide: '7.51',
    tolerance: '±0.04 mm',
    time: '09:39:41',
    confidence: 98.7,
    notes: 'Placeholder preview: uniform circularity and clean chamfer.',
  },
];

// Normalize BLT-03 status
PLACEHOLDER_BOLT_SAMPLES[2].status = 'PASS';

export const INSPECTION_HISTORY_DATA = [
  {
    id: 'INS-2026-0412',
    image: 'batch_0412.png',
    view: 'Top View',
    result: 'PASS',
    od: '10.02',
    idDim: '8.36',
    hex: '9.81',
    time: '09:48:12',
    date: '2026-12-31',
    boltType: 'M10 Hex Bolt',
  },
  {
    id: 'INS-2026-0411',
    image: 'batch_0411.png',
    view: 'Side View',
    result: 'FAIL',
    od: '12.19',
    idDim: '10.04',
    hex: '10.94',
    time: '09:44:05',
    date: '2026-12-31',
    boltType: 'M12 Hex Bolt',
  },
  {
    id: 'INS-2026-0410',
    image: 'batch_0410.png',
    view: 'Bottom View',
    result: 'PASS',
    od: '7.99',
    idDim: '6.64',
    hex: '7.51',
    time: '09:39:41',
    date: '2026-12-31',
    boltType: 'M8 Hex Bolt',
  },
  {
    id: 'INS-2026-0409',
    image: 'batch_0409.png',
    view: 'Top View',
    result: 'PASS',
    od: '10.00',
    idDim: '8.38',
    hex: '9.82',
    time: '09:31:18',
    date: '2026-12-31',
    boltType: 'M10 Hex Bolt',
  },
  {
    id: 'INS-2026-0408',
    image: 'batch_0408.png',
    view: 'Top View',
    result: 'FAIL',
    od: '16.21',
    idDim: '13.52',
    hex: '14.05',
    time: '09:22:50',
    date: '2026-12-31',
    boltType: 'M16 Structural',
  },
  {
    id: 'INS-2026-0407',
    image: 'batch_0407.png',
    view: 'Side View',
    result: 'PASS',
    od: '5.99',
    idDim: '4.91',
    hex: '5.77',
    time: '09:15:09',
    date: '2026-12-30',
    boltType: 'M6 Hex Bolt',
  },
  {
    id: 'INS-2026-0406',
    image: 'batch_0406.png',
    view: 'Bottom View',
    result: 'PASS',
    od: '11.98',
    idDim: '10.09',
    hex: '10.97',
    time: '09:04:33',
    date: '2026-12-30',
    boltType: 'M12 Hex Bolt',
  },
  {
    id: 'INS-2026-0405',
    image: 'batch_0405.png',
    view: 'Side View',
    result: 'FAIL',
    od: '8.14',
    idDim: '6.65',
    hex: '7.56',
    time: '08:52:47',
    date: '2026-12-30',
    boltType: 'M8 Hex Bolt',
  },
];

export const INSPECTION_TREND_DATA = [
  { label: '08:00', pass: 148, fail: 12 },
  { label: '09:00', pass: 186, fail: 15 },
  { label: '10:00', pass: 174, fail: 18 },
  { label: '11:00', pass: 210, fail: 14 },
  { label: '12:00', pass: 196, fail: 19 },
  { label: '13:00', pass: 204, fail: 16 },
  { label: '14:00', pass: 198, fail: 18 },
];

export const BOLT_STANDARDS_DB = [
  { code: 'M6', standard: 'ISO 4017', od: '6.00 mm', idMin: '4.92 mm', hexFlats: '10.00 mm', hexSide: '5.77 mm', tol: '±0.04 mm' },
  { code: 'M8', standard: 'ISO 4017', od: '8.00 mm', idMin: '6.65 mm', hexFlats: '13.00 mm', hexSide: '7.51 mm', tol: '±0.04 mm' },
  { code: 'M10', standard: 'ISO 4017', od: '10.00 mm', idMin: '8.38 mm', hexFlats: '17.00 mm', hexSide: '9.81 mm', tol: '±0.05 mm' },
  { code: 'M12', standard: 'ISO 4017', od: '12.00 mm', idMin: '10.11 mm', hexFlats: '19.00 mm', hexSide: '10.97 mm', tol: '±0.05 mm' },
  { code: 'M16', standard: 'ISO 4014', od: '16.00 mm', idMin: '13.55 mm', hexFlats: '24.00 mm', hexSide: '13.86 mm', tol: '±0.06 mm' },
];

export const DEFECT_CATEGORIES = [
  { name: 'Thread Pitch Damage', count: 38, severity: 'High', color: '#ef4444' },
  { name: 'Outer Diameter Out-of-Spec', count: 29, severity: 'High', color: '#f97316' },
  { name: 'Hex Head Deformation', count: 22, severity: 'Medium', color: '#eab308' },
  { name: 'Surface Corrosion / Pitting', count: 14, severity: 'Low', color: '#38bdf8' },
  { name: 'Chamfer Burr / Chipping', count: 9, severity: 'Medium', color: '#a855f7' },
];
