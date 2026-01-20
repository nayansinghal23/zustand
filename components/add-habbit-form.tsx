"use client";

import { useState } from "react";

import useHabbitStore from "@/store/store";

export default function AddHabbitForm() {
  const [name, setName] = useState<string>("");
  const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");

  const { addHabbit } = useHabbitStore();

  const handleOnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    addHabbit(name, frequency);
    setName("");
    setFrequency("daily");
  };

  return (
    <form
      className="w-full flex flex-col gap-4 p-4 border border-gray-300 rounded-md"
      onSubmit={(e) => handleOnSubmit(e)}
    >
      <div className="flex items-center gap-2">
        <label className="text-gray-900 font-medium">Habbit name :</label>
        <input
          type="text"
          placeholder="Enter habbit name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-black rounded-md px-2 py-1 text-sm text-gray-900"
        />
      </div>

      <div className="flex items-center gap-2">
        <label className="text-gray-900 font-medium">Frequency :</label>
        <select
          value={frequency}
          onChange={(e) => setFrequency(e.target.value as "daily" | "weekly")}
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
        </select>
      </div>

      <button className="bg-blue-500 text-white p-2 rounded-md hover:cursor-pointer">
        Add Habit
      </button>
    </form>
  );
}
