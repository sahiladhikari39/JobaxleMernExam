import Card from "./Card";

export default function StatsGrid() {
  return (
    <div className="grid">
      <Card title="Users" value="1200" />
      <Card title="Sales" value="$5400" />
      <Card title="Orders" value="320" />
      <Card title="Revenue" value="$12K" />
    </div>
  );
}