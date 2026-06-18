import {
 ResponsiveContainer,
 PieChart,
 Pie,
 Cell,
 Tooltip,
} from "recharts";

const data = [
 {
  name: "Customers",
  value: 600,
 },
 {
  name: "Builders",
  value: 120,
 },
 {
  name: "Lawyers",
  value: 60,
 },
];

export default function UserChart() {
 return (
  <ResponsiveContainer
   width="100%"
   height={350}
  >
   <PieChart>
    <Pie
     data={data}
     dataKey="value"
     nameKey="name"
     outerRadius={120}
    >
     {data.map(
      (_, index) => (
       <Cell
        key={index}
       />
      )
     )}
    </Pie>

    <Tooltip />
   </PieChart>
  </ResponsiveContainer>
 );
}