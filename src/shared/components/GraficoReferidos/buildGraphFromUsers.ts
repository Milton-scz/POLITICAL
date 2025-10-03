import { IReferral } from "@/shared/services/affiliates/types";

export type User = {
  id: number;
  name: string;
  phone: string;
  code: string;
  location: string;
  referrerId: number | null;
  totalReferrals: number;
  propiosReferidos: number;
  referralIds?: number[];
  level?: number;
};

export type Node = {
  id: string;
  name: string;
  level: number;
  childCount: number;
};

export type Link = { source: string; target: string };
export type GraphData = { nodes: Node[]; links: Link[] };

export function buildGraphFromUsers(users: IReferral[]): GraphData {
  const nodes: Node[] = [];
  const links: Link[] = [];
  const levels: Record<number, number> = {};

  users.forEach((user) => {
    // Calcular nivel
    const level = user.referrerId ? (levels[user.referrerId] ?? 0) + 1 : 0;
    levels[user.id] = level;

    // Agregar el nodo aunque no tenga hijos
    nodes.push({
      id: String(user.id),
      name: user.name,
      level,
      childCount: user.totalReferrals,
    });

    // Solo agregar link si tiene referrerId válido
    if (user.referrerId !== null) {
      links.push({ source: String(user.referrerId), target: String(user.id) });
    }
  });

  return { nodes, links };
}
