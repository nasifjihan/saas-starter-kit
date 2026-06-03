export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Overview</h1>

      <div className="grid md:grid-cols-4 gap-4 mt-6">
        <Stat title="Revenue" value="$12,400" />
        <Stat title="Users" value="1,240" />
        <Stat title="Projects" value="32" />
        <Stat title="Growth" value="12%" />
      </div>
    </div>
  );
}

type StatProps = {
  title: string;
  value: string;
};

function Stat({ title, value }: StatProps) {
  return (
    <div className="border p-4 rounded-xl">
      <p className="text-sm text-muted-foreground">{title}</p>
      <h2 className="text-xl font-bold">{value}</h2>
    </div>
  );
}
