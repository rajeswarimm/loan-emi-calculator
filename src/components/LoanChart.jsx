import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend
} from 'recharts'

function LoanChart({ principal, interest }) {

  const data = [
    { name: 'Principal Amount', value: principal },
    { name: 'Total Interest', value: interest }
  ]

  const COLORS = ['#0f766e', '#fbbf24']

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="45%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={2}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value) =>
              `₹${Number(value).toLocaleString('en-IN', {
                maximumFractionDigits: 2
              })}`
            }
          />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default LoanChart