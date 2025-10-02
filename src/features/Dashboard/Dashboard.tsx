import { useEffect, useRef, useState } from "react";
import { IDashboardProps } from "./types";
import {
  IGetTopReferralsResponse,
  IReferral,
} from "@/shared/services/affiliates/types";
import { User } from "@/shared/components/GraficoReferidos/buildGraphFromUsers";
import Graph2DComponent from "@/shared/components/GraficoReferidos/Graph2DComponent";
import { MessageCircle } from 'lucide-react';

import { Button } from "@/components/ui/button"; // ✅ debe ser tu Button custom

function mapReferralsToUsers(referrals: IReferral[]): User[] {
  const referralMap: Record<number, number[]> = {};
  referrals.forEach((r) => {
    if (r.referrerId) {
      if (!referralMap[r.referrerId]) referralMap[r.referrerId] = [];
      referralMap[r.referrerId].push(r.id);
    }
  });

  const levels: Record<number, number> = {};
  return referrals.map((r) => {
    const level = r.referrerId ? (levels[r.referrerId] ?? 0) + 1 : 0;
    levels[r.id] = level;
    return {
      id: r.id,
      name: r.name,
      phone: r.phone,
      code: r.code,
      referrerId: r.referrerId ?? null,
      totalReferrals: r.totalReferrals,
      propiosReferidos: referralMap[r.id]?.length ?? 0,
      referralIds: [],
      level,
      location: r.location ?? "",
    };
  });
}

const Dashboard = ({ getTopReferrals, getTopProducts }: IDashboardProps) => {
  const [referrals, setReferrals] = useState<IReferral[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const graphRef = useRef<any>(null); // <-- Referencia al grafo

  useEffect(() => {
    const fetchReferrals = async () => {
      try {
        const data: IGetTopReferralsResponse = await getTopReferrals(10);
        setReferrals(data);

        let mappedUsers: User[] = mapReferralsToUsers(data);
        // Eliminar su propio id de referralIds
        mappedUsers = mappedUsers.map((user) => ({
          ...user,
          referralIds: user.referralIds?.filter((id) => id !== user.id),
        }));

        setUsers(mappedUsers);
      } catch (error) {
        console.error("Error fetching top referrals:", error);
      }
    };

    fetchReferrals();
  }, [getTopReferrals]);
  const handleCenterGraph = () => {
    if (graphRef.current) {
      graphRef.current.centerGraph?.(); // Método expuesto desde GraphComponent
    }
  };

  return (
    // <div className="flex h-full flex-1 flex-col gap-4 py-4">
    //   <div className="flex items-center justify-between">
    //     <div className="flex flex-1">
    //       <h2 className="text-2xl font-semibold tracking-tight">
    //         Dashboard
    //       </h2>
    //     </div>
    //   </div>

    //   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    //     <TopReferralsChart getTopReferrals={getTopReferrals} />
    //     <TopProductsChart getTopProducts={getTopProducts} />
    //   </div>
    // </div>

    <div className="flex flex-col lg:flex-row h-full gap-4 py-4">
      {/* Panel de detalles - Top en mobile, Left en desktop */}
      <div
        className="
        w-full lg:w-1/6 
        p-4 rounded-lg shadow-md 
        bg-blue-200 dark:bg-gray-800 
        text-gray-900 dark:text-gray-100
        order-2 lg:order-1
        max-h-64 lg:max-h-none
        overflow-y-auto lg:overflow-visible
      "
      >
        <h2 className="text-xl lg:text-2xl font-semibold mb-4">
          Detalles del Referido
        </h2>
        {selectedUser ? (
          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:gap-2 lg:flex-col lg:gap-0">
              <span className="font-medium">Nombre:</span>
              <span className="lg:block">{selectedUser.name}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2 lg:flex-col lg:gap-0">
              <span className="font-medium">Teléfono:</span>{" "}
              <span className="lg:block">{selectedUser.phone}</span>
            </div>
             <div className="flex flex-col sm:flex-row sm:gap-2 lg:flex-col lg:gap-0">
              <span className="font-medium">Ubicacion:</span>{" "}
              <span className="lg:block">{selectedUser.location ?? "-"}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2 lg:flex-col lg:gap-0">
              <span className="font-medium">Código:</span>
              <span className="lg:block">{selectedUser.code}</span>
            </div>
           <div className="flex flex-col sm:flex-row sm:gap-2 lg:flex-col lg:gap-0">
            <span className="font-medium">Referido por:</span>{" "}
            <span className="lg:block">
              {selectedUser.referrerId
                ? users.find(u => u.id === selectedUser.referrerId)?.name ?? "-"
                : "-"}
            </span>
          </div>
            <div className="flex flex-col sm:flex-row sm:gap-2 lg:flex-col lg:gap-0">
              <span className="font-medium">Nivel:</span>{" "}
              <span className="lg:block">{selectedUser.level ?? "-"}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2 lg:flex-col lg:gap-0">
              <span className="font-medium">Total Referidos:</span>{" "}
              <span className="lg:block">
                {selectedUser.propiosReferidos ?? "-"}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2 lg:flex-col lg:gap-0">
              <span className="font-medium">Red:</span>{" "}
              <span className="lg:block">{selectedUser.totalReferrals}</span>
            </div>
            
           {/* Botón de WhatsApp */}
      <div className="mt-4">
        <Button
          variant="default"
          className="flex items-center gap-2 w-full justify-center"
        onClick={() => {
        const message = `https://api.whatsapp.com/send?phone=${selectedUser.phone.replace(/\D/g, "")}&text=Hola%20${selectedUser.name}%2C%20%C2%BFc%C3%B3mo%20est%C3%A1s%3F%20%F0%9F%98%8A%0A%0ATe%20contacto%20porque%20estamos%20impulsando%20un%20proyecto%20pol%C3%ADtico%20ciudadano%20que%20busca%20sumar%20voces%20aut%C3%A9nticas%20como%20la%20tuya.%20Valoramos%20tu%20influencia%20y%20la%20conexi%C3%B3n%20que%20tienes%20con%20la%20gente%2C%20y%20creemos%20que%20podr%C3%ADas%20ser%20un%20aliado%20clave%20para%20compartir%20nuestras%20propuestas%20y%20generar%20impacto%20real.%0A%0A%C2%BFPodemos%20agendar%20una%20breve%20reuni%C3%B3n%20esta%20semana%20para%20contarte%20los%20detalles%20y%20ver%20c%C3%B3mo%20podemos%20trabajar%20juntos%3F%20%F0%9F%99%8C`;

       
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

      {/* Grafo - Main content en mobile y desktop */}
      <div
        className="
        w-full 
        h-[50vh] sm:h-[60vh] lg:h-[90vh] 
        relative 
        border-2 border-gray-300 dark:border-gray-600 
        rounded-lg overflow-hidden
        order-1 lg:order-2
        min-h-[400px]
      "
      >
        <button
          onClick={handleCenterGraph}
          className="
            absolute top-2 right-2 lg:top-4 lg:right-4
            bg-blue-400 dark:bg-blue-500
            text-white
            px-3 py-1.5 lg:px-4 lg:py-2 
            rounded shadow-md
            hover:bg-blue-700 dark:hover:bg-blue-600
            backdrop-blur-sm
            transition-colors
            z-10
            text-sm lg:text-base
          "
        >
          Centrar
        </button>

        {users.length > 0 && (
          <Graph2DComponent
            ref={graphRef}
            users={users}
            onNodeClick={setSelectedUser}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
