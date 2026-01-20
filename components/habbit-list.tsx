"use client";

import useHabbitStore from "@/store/store";

export default function HabbitList() {
  const { habbits, deleteHabbit } = useHabbitStore();

  return (
    <div className="flex flex-col gap-2 w-full">
      {habbits.map((habbit) => (
        <div
          key={habbit.id}
          className="p-3 border rounded-md shadow-sm flex flex-col gap-1"
        >
          <p className="font-semibold text-lg">{habbit.name}</p>
          <p className="text-sm text-gray-600">Frequency: {habbit.frequency}</p>
          <button
            className="p-1 flex items-center justify-center border border-black rounded-md hover:cursor-pointer"
            onClick={() => deleteHabbit(habbit.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
