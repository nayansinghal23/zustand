import AddHabbitForm from "@/components/add-habbit-form";
import HabbitList from "@/components/habbit-list";

export default function Home() {
  return (
    <main className="w-full h-full flex flex-col gap-3 items-center p-5">
      <p className="text-2xl font-bold text-gray-900">Habbit Tracker</p>
      <AddHabbitForm />
      <HabbitList />
      {/* STATS */}
    </main>
  );
}
