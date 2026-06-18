import {
 ResponsiveContainer,
 BarChart,
 Bar,
 XAxis,
 YAxis,
 Tooltip,
} from "recharts";

const data = [
 { month: "Jan", revenue: 45000 },
 { month: "Feb", revenue: 70000 },
 { month: "Mar", revenue: 90000 },
 { month: "Apr", revenue: 120000 },
 { month: "May", revenue: 140000 },
];

export default function RevenueChart() {
 return (
  <ResponsiveContainer
   width="100%"
   height={350}
  >
   <BarChart data={data}>
    <XAxis dataKey="month" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="revenue" />
   </BarChart>
  </ResponsiveContainer>
 );
}