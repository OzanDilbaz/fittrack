import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function ProgressChart({
  labels = [],
  values = [],
  label = 'Progress',
  color = '#b91c1c',
  goalValue = null,
  unit = 'kg'
}) {
  if (!labels.length) {
    return <p className="muted">Not enough data to display a chart yet.</p>;
  }

  const datasets = [
    {
      label: `${label} (${unit})`,
      data: values,
      borderColor: color,
      backgroundColor: color,
      tension: 0.25,
      pointRadius: 4
    }
  ];

  if (goalValue !== null && goalValue !== undefined) {
    datasets.push({
      label: `Goal (${goalValue} ${unit})`,
      data: labels.map(() => goalValue),
      borderColor: '#16a34a',
      borderDash: [6, 6],
      pointRadius: 0,
      fill: false
    });
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: Boolean(goalValue) }
    }
  };

  return (
    <div style={{ height: '240px' }}>
      <Line data={{ labels, datasets }} options={options} />
    </div>
  );
}