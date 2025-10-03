"use client";

import { useEffect, useRef, useState } from "react";
import Graph2DComponent from "@/shared/components/GraficoReferidos/Graph2DComponent";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

import { IGetTopReferralsResponse, IReferral } from "@/shared/services/affiliates/types";
import { User } from "@/shared/components/GraficoReferidos/buildGraphFromUsers";

interface IDashboardProps {
  getTopReferrals: (limit?: number) => Promise<IGetTopReferralsResponse>;
}

function mapReferralsToUsers(referrals: IReferral[]): User[] {
  const referralMap: Record<number, number[]> = {};

  // Mapear referidos directos
  referrals.forEach((r) => {
    if (r.referrerId != null) {
      if (!referralMap[r.referrerId]) referralMap[r.referrerId] = [];
      referralMap[r.referrerId].push(r.id);
    }
  });

  const levels: Record<number, number> = {};

  return referrals.map((r) => {
    const level = r.referrerId != null ? (levels[r.referrerId] ?? 0) + 1 : 0;
    levels[r.id] = level;
    return {
      id: r.id,
      name: r.name,
      phone: r.phone,
      code: r.code,
      referrerId: r.referrerId ?? null,
      totalReferrals: r.totalReferrals,
      propiosReferidos: referralMap[r.id]?.length ?? 0,
      referralIds: referralMap[r.id] || [],
      level,
      location: r.location ?? "",
    };
  });
}

const Dashboard = ({ getTopReferrals }: IDashboardProps) => {
  const [referrals, setReferrals] = useState<IReferral[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const graphRef = useRef<any>(null);

  useEffect(() => {
   const fetchReferrals = async () => {
  try {
    const data: IGetTopReferralsResponse = await getTopReferrals(50);
    setReferrals(data);

    const mappedUsers: User[] = mapReferralsToUsers(data).map(user => ({
      ...user,
      referralIds: user.referralIds?.filter(id => id !== user.id),
    }));

    setUsers(mappedUsers);
  } catch (error) {
    console.error("Error fetching top referrals:", error);
  }
};

    fetchReferrals();
  }, [getTopReferrals]);

  const handleCenterGraph = () => {
    if (graphRef.current) graphRef.current.centerGraph?.();
  };

  // Crear un mapa rápido de usuarios por id
  const userMap = Object.fromEntries(users.map((u) => [u.id, u]));

  // Función recursiva para contar toda la red de un usuario
  const contarRedTotal = (userId: number): number => {
    const directos = users.filter((u) => u.referrerId === userId);
    return directos.reduce((acc, u) => acc + 1 + contarRedTotal(u.id), 0);
  };

  return (
    <div className="flex flex-col lg:flex-row h-full gap-4 py-4">
      {/* Panel de detalles */}
      <div className="w-full lg:w-1/6 p-4 rounded-lg shadow-md bg-blue-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100 order-2 lg:order-1 max-h-64 lg:max-h-none overflow-y-auto lg:overflow-visible">
        <h2 className="text-xl lg:text-2xl font-semibold mb-4">
          Detalles del Referido
        </h2>
        {selectedUser ? (
          <div className="space-y-2">
            <div>
              <span className="font-medium">Nombre:</span> {selectedUser.name}
            </div>
            <div>
              <span className="font-medium">Teléfono:</span> {selectedUser.phone}
            </div>
            <div>
              <span className="font-medium">Ubicacion:</span> {selectedUser.location ?? "-"}
            </div>
            <div>
              <span className="font-medium">Código:</span> {selectedUser.code}
            </div>
            <div>
              <span className="font-medium">Referido por:</span>{" "}
              {selectedUser.referrerId
                ? userMap[selectedUser.referrerId]?.name ?? "-"
                : "-"}
            </div>
            <div>
              <span className="font-medium">Nivel:</span> {selectedUser.level ?? "-"}
            </div>
            <div>
              <span className="font-medium">Referidos directos:</span>{" "}
              {selectedUser.propiosReferidos ?? 0}
            </div>
            <div>
              <span className="font-medium">Total red:</span>{" "}
              {contarRedTotal(selectedUser.id)}
            </div>

            {/* Botón de WhatsApp */}
            <div className="mt-4">
              <Button
                variant="default"
                className="flex items-center gap-2 w-full justify-center"
                onClick={() => {
                  const message = `https://api.whatsapp.com/send?phone=${selectedUser.phone.replace(/\D/g, "")}&text=Hola%20${selectedUser.name}%2C%20%C2%BFc%C3%B3mo%20est%C3%A1s%3F`;
                  window.open(message, "_blank");
                }}
              >
                <MessageCircle className="w-5 h-5 text-green-600" />
                Enviar WhatsApp
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-sm lg:text-base">
            Haz clic en un nodo para ver los detalles.
          </p>
        )}
      </div>

      {/* Grafo 2D */}
      <div className="w-full h-[50vh] sm:h-[60vh] lg:h-[90vh] relative border-2 border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden order-1 lg:order-2 min-h-[400px]">
        <button
          onClick={handleCenterGraph}
          className="absolute top-2 right-2 lg:top-4 lg:right-4 bg-blue-400 dark:bg-blue-500 text-white px-3 py-1.5 lg:px-4 lg:py-2 rounded shadow-md hover:bg-blue-700 dark:hover:bg-blue-600 backdrop-blur-sm transition-colors z-10 text-sm lg:text-base"
        >
          Centrar
        </button>

        {users.length > 0 && (
          <Graph2DComponent ref={graphRef} users={users} onNodeClick={setSelectedUser} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
