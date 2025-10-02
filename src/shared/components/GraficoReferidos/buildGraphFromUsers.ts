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
  // Filtrar solo nodos con hijos
  const nodesWithChildren = users.filter((user) => user.totalReferrals > 0);

  const nodes: Node[] = [];
  const links: Link[] = [];
  const levels: Record<number, number> = {};

  // IDs válidos para los enlaces
  const validNodeIds = new Set(nodesWithChildren.map((u) => u.id));

  nodesWithChildren.forEach((user) => {
    const level = user.referrerId ? (levels[user.referrerId] ?? 0) + 1 : 0;
    levels[user.id] = level;

    nodes.push({
      id: String(user.id),
      name: user.name,
      level,
      childCount: user.totalReferrals,
    });

    // Solo agregar links si ambos nodos existen
    if (user.referrerId && validNodeIds.has(user.referrerId)) {
      links.push({ source: String(user.referrerId), target: String(user.id) });
    }
  });

  return { nodes, links };
}
