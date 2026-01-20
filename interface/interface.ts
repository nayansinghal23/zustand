export interface IHabbit {
    id: string;
    name: string;
    frequency: "daily" | "weekly" ;
    completedDates: string[];
    createdAt: string;
}

export interface IHabbitState {
    habbits: IHabbit[];
    addHabbit: (name: string, frequency: "daily" | "weekly") => void;
    deleteHabbit: (id: string) => void;
    fetchHabbits: () => Promise<void>;
}