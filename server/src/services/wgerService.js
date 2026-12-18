const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
let cachedExercises = null;
let cachedAt = 0;

const FALLBACK_EXERCISES = [
  { id: 192, name: 'Bench Press', muscle: 'Chest', description: 'Compound barbell press performed flat on a bench targeting pectorals, front delts, and triceps.' },
  { id: 163, name: 'Incline DB Press', muscle: 'Chest', description: 'Dumbbell press on a 30-degree incline bench emphasizing the upper chest.' },
  { id: 88, name: 'Cable Fly', muscle: 'Chest', description: 'Isolation chest movement providing constant tension through the full range of motion.' },
  { id: 83, name: 'Push-Ups', muscle: 'Chest', description: 'Bodyweight horizontal push exercise for chest, shoulders, and core stability.' },
  { id: 107, name: 'Pull-Ups', muscle: 'Back', description: 'Vertical bodyweight pull targeting latissimus dorsi, upper back, and biceps.' },
  { id: 109, name: 'Barbell Row', muscle: 'Back', description: 'Bent-over compound rowing movement for back thickness and posterior chain.' },
  { id: 122, name: 'Lat Pulldown', muscle: 'Back', description: 'Cable vertical pull strengthening the lats and teres major.' },
  { id: 105, name: 'Deadlift', muscle: 'Back', description: 'Full-body hip hinge lift targeting posterior chain, erectors, glutes, and hamstrings.' },
  { id: 111, name: 'Squat', muscle: 'Legs', description: 'Barbell back squat building quadriceps, glutes, and overall lower-body strength.' },
  { id: 115, name: 'Romanian Deadlift', muscle: 'Legs', description: 'Hip-hinge barbell lift emphasizing hamstrings and glutes with a controlled eccentric.' },
  { id: 177, name: 'Leg Press', muscle: 'Legs', description: 'Machine-based lower body press allowing high quad and glute loading.' },
  { id: 113, name: 'Bulgarian Split Squat', muscle: 'Legs', description: 'Unilateral lower-body exercise for quads, glutes, and hip stability.' },
  { id: 119, name: 'Shoulder Press', muscle: 'Shoulders', description: 'Overhead press developing anterior and lateral deltoids plus triceps.' },
  { id: 148, name: 'Lateral Raise', muscle: 'Shoulders', description: 'Dumbbell isolation exercise targeting the lateral head of the deltoid.' },
  { id: 74, name: 'Barbell Curl', muscle: 'Arms', description: 'Classic standing curl targeting the biceps brachii.' },
  { id: 89, name: 'Triceps Pushdown', muscle: 'Arms', description: 'Cable isolation movement strengthening all three heads of the triceps.' },
  { id: 81, name: 'Hammer Curl', muscle: 'Arms', description: 'Neutral-grip dumbbell curl focusing on brachialis and forearms.' },
  { id: 91, name: 'Plank', muscle: 'Core', description: 'Isometric core stabilization exercise engaging rectus abdominis and obliques.' }
];

function stripHtml(html = '') {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function normalizeCategory(categoryName = '') {
  const lower = categoryName.toLowerCase();
  if (lower.includes('chest')) return 'Chest';
  if (lower.includes('back')) return 'Back';
  if (lower.includes('leg') || lower.includes('calves')) return 'Legs';
  if (lower.includes('shoulder')) return 'Shoulders';
  if (lower.includes('arm')) return 'Arms';
  if (lower.includes('abs') || lower.includes('core')) return 'Core';
  return 'Other';
}

export async function getExercises() {
  const now = Date.now();
  if (cachedExercises && now - cachedAt < CACHE_TTL_MS) {
    return cachedExercises;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    const res = await fetch('https://wger.de/api/v2/exerciseinfo/?limit=100&offset=0', {
      signal: controller.signal
    });
    clearTimeout(timer);

    if (!res.ok) throw new Error(`wger responded with ${res.status}`);
    const data = await res.json();

    const parsed = (data.results || [])
      .map((item) => {
        const eng =
          (item.translations || []).find((t) => t.language === 2 && t.name) ||
          (item.translations || []).find((t) => t.name);
        if (!eng?.name) return null;
        return {
          id: item.id,
          name: eng.name.trim(),
          muscle: normalizeCategory(item.category?.name || ''),
          description: stripHtml(eng.description) || 'Strength training exercise.'
        };
      })
      .filter(Boolean);

    const seen = new Set(FALLBACK_EXERCISES.map((e) => e.name.toLowerCase()));
    const merged = [
      ...FALLBACK_EXERCISES,
      ...parsed.filter((e) => !seen.has(e.name.toLowerCase()))
    ];

    cachedExercises = merged;
    cachedAt = now;
    return cachedExercises;
  } catch (err) {
    console.warn('wger API fetch failed, using fallback exercises:', err.message);
    cachedExercises = FALLBACK_EXERCISES;
    cachedAt = now;
    return cachedExercises;
  }
}

export async function getExerciseById(id) {
  const list = await getExercises();
  return list.find((e) => e.id === Number(id)) || null;
}