import { useReducer, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { toDisplay, toKg } from '../utils/units';
import SetRow from '../components/SetRow';
import ExercisePicker from '../components/ExercisePicker';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';

const emptyState = {
  name: '',
  date: new Date().toISOString().slice(0, 10),
  note: '',
  exercises: []
};

function workoutReducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return action.payload;
    case 'SET_META':
      return { ...state, [action.field]: action.value };
    case 'ADD_EXERCISE':
      return {
        ...state,
        exercises: [
          ...state.exercises,
          {
            exerciseId: action.exercise.id,
            exerciseName: action.exercise.name,
            sets: [{ reps: 8, weight: 0 }]
          }
        ]
      };
    case 'REMOVE_EXERCISE':
      return {
        ...state,
        exercises: state.exercises.filter((_, i) => i !== action.index)
      };
    case 'ADD_SET':
      return {
        ...state,
        exercises: state.exercises.map((ex, i) => {
          if (i !== action.exIndex) return ex;
          const last = ex.sets[ex.sets.length - 1] || { reps: 8, weight: 0 };
          return { ...ex, sets: [...ex.sets, { ...last }] };
        })
      };
    case 'UPDATE_SET':
      return {
        ...state,
        exercises: state.exercises.map((ex, i) =>
          i !== action.exIndex
            ? ex
            : {
                ...ex,
                sets: ex.sets.map((s, si) =>
                  si !== action.setIndex ? s : { ...s, [action.field]: action.value }
                )
              }
        )
      };
    case 'REMOVE_SET':
      return {
        ...state,
        exercises: state.exercises.map((ex, i) =>
          i !== action.exIndex
            ? ex
            : { ...ex, sets: ex.sets.filter((_, si) => si !== action.setIndex) }
        )
      };
    case 'RESET':
      return emptyState;
    default:
      return state;
  }
}

export default function WorkoutLoggerPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user } = useAuth();
  const unit = user?.unit || 'kg';

  const { draft, saveDraft, clearDraft } = useWorkoutStore();
  const [state, dispatch] = useReducer(workoutReducer, !isEdit && draft ? draft : emptyState);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    api
      .get(`/workouts/${id}`)
      .then((res) => {
        const w = res.workout;
        dispatch({
          type: 'INIT',
          payload: {
            name: w.name,
            date: new Date(w.date).toISOString().slice(0, 10),
            note: w.note || '',
            exercises: w.exercises.map((ex) => ({
              ...ex,
              sets: ex.sets.map((s) => ({ reps: s.reps, weight: toDisplay(s.weight, unit) }))
            }))
          }
        });
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, isEdit, unit]);

  useEffect(() => {
    if (!isEdit) saveDraft(state);
  }, [state, isEdit, saveDraft]);

  async function handleSave(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const payload = {
        name: state.name,
        date: state.date,
        note: state.note,
        exercises: state.exercises.map((ex) => ({
          exerciseId: ex.exerciseId,
          exerciseName: ex.exerciseName,
          sets: ex.sets.map((s) => ({
            reps: Number(s.reps),
            weight: toKg(s.weight, unit)
          }))
        }))
      };

      if (isEdit) {
        await api.put(`/workouts/${id}`, payload);
      } else {
        await api.post('/workouts', payload);
        clearDraft();
      }
      navigate('/workouts');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="container"><Loader /></div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>{isEdit ? 'Edit Workout' : 'New Workout'}</h1>
        {!isEdit && (
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={() => {
              clearDraft();
              dispatch({ type: 'RESET' });
            }}
          >
            Clear Draft
          </button>
        )}
      </div>

      <ErrorMessage message={error} />

      <form onSubmit={handleSave}>
        <div className="card">
          <div className="row">
            <div className="form-group" style={{ flex: '2 1 220px' }}>
              <label>Workout Name</label>
              <input
                className="input"
                placeholder="e.g., Push Day"
                value={state.name}
                onChange={(e) => dispatch({ type: 'SET_META', field: 'name', value: e.target.value })}
                required
              />
            </div>
            <div className="form-group" style={{ flex: '1 1 150px' }}>
              <label>Date</label>
              <input
                type="date"
                className="input"
                value={state.date}
                onChange={(e) => dispatch({ type: 'SET_META', field: 'date', value: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Notes (optional)</label>
            <input
              className="input"
              placeholder="Energy level, cues, rest times..."
              value={state.note}
              onChange={(e) => dispatch({ type: 'SET_META', field: 'note', value: e.target.value })}
            />
          </div>
        </div>

        {state.exercises.map((ex, exIdx) => (
          <div key={`${ex.exerciseId}-${exIdx}`} className="card">
            <div className="row-between" style={{ marginBottom: '0.65rem' }}>
              <h3 style={{ textTransform: 'uppercase', fontSize: '0.95rem' }}>{ex.exerciseName}</h3>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => dispatch({ type: 'REMOVE_EXERCISE', index: exIdx })}
              >
                Remove
              </button>
            </div>

            <div className="set-grid set-header">
              <span>Set</span>
              <span>Reps</span>
              <span>{unit}</span>
              <span>×</span>
            </div>

            {ex.sets.map((s, sIdx) => (
              <SetRow
                key={sIdx}
                index={sIdx}
                setItem={s}
                unit={unit}
                onChange={(field, value) =>
                  dispatch({ type: 'UPDATE_SET', exIndex: exIdx, setIndex: sIdx, field, value })
                }
                onRemove={() => dispatch({ type: 'REMOVE_SET', exIndex: exIdx, setIndex: sIdx })}
              />
            ))}

            <button
              type="button"
              className="btn btn-sm btn-outline"
              style={{ marginTop: '0.4rem' }}
              onClick={() => dispatch({ type: 'ADD_SET', exIndex: exIdx })}
            >
              + Add set
            </button>
          </div>
        ))}

        <div className="row">
          <button type="button" className="btn btn-outline" onClick={() => setPickerOpen(true)}>
            + Add exercise
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save workout'}
          </button>
        </div>
      </form>

      {pickerOpen && (
        <ExercisePicker
          onPick={(exercise) => {
            dispatch({ type: 'ADD_EXERCISE', exercise });
            setPickerOpen(false);
          }}
          onClose={() => setPickerOpen(false)}
        />
      )}
    </div>
  );
}