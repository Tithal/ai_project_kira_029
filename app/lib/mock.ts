export type Character = {
  id: string;
  name: string;
  race: string;
  className: string;
  level: number;
  player: string;
  notes: string;
};

export type Session = {
  id: string;
  number: number;
  title: string;
  date: string;
  chronicle: string;
};

export const characters: Character[] = [
  { id: "char-1", name: "Елінор", race: "Ельф", className: "Рейнджер", level: 7, player: "Олена", notes: "Шукає зниклу братію лісу." },
  { id: "char-2", name: "Бром", race: "Дворф", className: "Клірик", level: 6, player: "Андрій", notes: "Обслуговує древній храм." },
];

export const sessions: Session[] = [
  { id: "session-1", number: 1, title: "Покинуте підземелля", date: "2026-11-08", chronicle: "Партія знайшла вхід до стародавніх руїн." },
  { id: "session-2", number: 2, title: "Лігво дракона", date: "2026-12-02", chronicle: "Герої уклали тимчасовий союз із драконовою вартою." },
];
