const LB_PER_KG = 2.20462;

export function toDisplay(kgValue, unit = 'kg') {
  if (kgValue === null || kgValue === undefined) return 0;
  const val = unit === 'lb' ? kgValue * LB_PER_KG : kgValue;
  return Math.round(val * 10) / 10;
}

export function toKg(inputValue, unit = 'kg') {
  const num = Number(inputValue);
  if (Number.isNaN(num)) return 0;
  const kg = unit === 'lb' ? num / LB_PER_KG : num;
  return Math.round(kg * 10) / 10;
}

export function formatVolume(kgVolume, unit = 'kg') {
  const val = unit === 'lb' ? kgVolume * LB_PER_KG : kgVolume;
  if (val >= 1000) {
    return `${(val / 1000).toFixed(1)}${unit === 'kg' ? 't' : 'k lb'}`;
  }
  return `${Math.round(val)} ${unit}`;
}

export function calcBMI(weightKg, heightCm) {
  if (!weightKg || !heightCm) return null;
  const meters = heightCm / 100;
  return Math.round((weightKg / (meters * meters)) * 10) / 10;
}

export function bmiCategory(bmi) {
  if (!bmi) return '—';
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

export function formatShortDate(dateValue) {
  const d = new Date(dateValue);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${day}.${month}`;
}