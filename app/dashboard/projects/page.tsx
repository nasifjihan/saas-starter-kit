export default function Projects() {
  const projects = [
    { name: "AI Resume Builder", status: "Active" },
    { name: "Invoice App", status: "Beta" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Projects</h1>

      <div className="mt-6 space-y-2">
        {projects.map((p) => (
          <div
            key={p.name}
            className="border p-4 rounded-xl flex justify-between"
          >
            <span>{p.name}</span>
            <span className="text-sm">{p.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
