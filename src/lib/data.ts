export type RideOption = {
  id: "x" | "go" | "moto";
  name: string;
  desc: string;
  price: number;
  eta: string;
};

export const rideOptions: RideOption[] = [
  { id: "x", name: "KuendaX", desc: "3 min · Confortável", price: 1500, eta: "3 min" },
  { id: "go", name: "KuendaGo", desc: "5 min · Económico", price: 1000, eta: "5 min" },
  { id: "moto", name: "KuendaMoto", desc: "2 min · Rápido", price: 800, eta: "2 min" },
];

export type Transaction = {
  id: number;
  kind: "ride" | "topup";
  name: string;
  date: string;
  amount: number;
};

export const recentTransactions: Transaction[] = [
  { id: 1, kind: "ride", name: "KuendaX", date: "12 Mai, 08:45", amount: -1500 },
  { id: 2, kind: "ride", name: "KuendaMoto", date: "11 Mai, 17:30", amount: -800 },
  { id: 3, kind: "topup", name: "Carregamento", date: "10 Mai, 14:20", amount: 3000 },
  { id: 4, kind: "ride", name: "KuendaGo", date: "10 Mai, 09:15", amount: -1000 },
];

export const driver = {
  name: "João António",
  rating: 4.9,
  car: "Toyota Corolla",
  plate: "LD-23-AB",
};

export const tripDetails = {
  eta: "3 min",
  distance: "1,2 km",
  price: 1500,
};

export const user = {
  firstName: "Manuel",
  fullName: "Manuel Francisco",
  phone: "+244 923 456 789",
  balance: 2450,
};

export function formatKz(value: number) {
  const sign = value < 0 ? "-" : "";
  return `${sign}${Math.abs(value).toLocaleString("pt-PT").replace(/,/g, ".")} Kz`;
}
