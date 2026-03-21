import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";
import type { ChartData } from "../types";

const data: ChartData[] = [
  { name: "Jan", users: 400 },
  { name: "Feb", users: 800 },
  { name: "Mar", users: 600 },
  { name: "Apr", users: 1200 }
];

const Dashboard: React.FC = () => {
  return (
    <div>
      <div className="card-grid">
        <div className="card">Users: 1,245</div>
        <div className="card">Revenue: $12,340</div>
        <div className="card">Orders: 320</div>
        <div className="card">Growth: 18%</div>
      </div>

      <div className="charts">
        <div className="chart-box">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="users" stroke="#007bff" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#28a745" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;