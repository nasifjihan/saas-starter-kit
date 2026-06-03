export default function Settings() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Settings</h1>

      <div className="mt-6 space-y-4">
        <input className="border p-2 w-full" placeholder="Name" />
        <input className="border p-2 w-full" placeholder="Email" />
      </div>
    </div>
  );
}
