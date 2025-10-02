import { parseAsInteger, useQueryStates } from "nuqs";
import { LIMIT, LIMIT_QP, PAGE_QP } from "../constants";
import { useEffect, useRef, useState } from "react";
import { IServiceResponseMeta } from "@/shared/types";
import { IGetUsersArgs, IUser } from "@/shared/services/users/types";
import { useUsersContext } from "../../UsersContextProvider/UsersContextProvider";

export function useFetchUsers() {
  const [query, setQuery] = useQueryStates({
    [PAGE_QP]: parseAsInteger,
    [LIMIT_QP]: parseAsInteger,
  });

  const {
    services: { getUsers },
  } = useUsersContext();

  const [data, setData] = useState<IUser[] | null>(null);
  const [metadata, setMetadata] = useState<IServiceResponseMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const queryValues: any = {};

    if (query) {
      queryValues[PAGE_QP] = query[PAGE_QP] ?? 1;
      queryValues[LIMIT_QP] = query[LIMIT_QP] ?? LIMIT;
    }

    if (!query || !query[PAGE_QP] || !query[LIMIT_QP]) {
      setQuery({
        ...queryValues,
      });
    }
  }, []);

  useEffect(() => {
    if (query[PAGE_QP] == null || query[LIMIT_QP] == null) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = getParams();
        const response = await getUsers(params);
        setData(response.data);
        setMetadata(response.meta ?? null);
      } catch (err) {
        setError("Error fetching users");
        console.warn("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query]);

  const getParams = (): IGetUsersArgs => {
    return {
      pg: query[PAGE_QP]!,
      lm: query[LIMIT_QP]!,
    };
  };

  const setPage = (newPage: number) => {
    setQuery({ [PAGE_QP]: newPage });
  };

  const setLimit = (newLimit: number) => {
    setQuery({ [LIMIT_QP]: newLimit });
  };
  return { data, loading, error, metadata, setPage, setLimit };
}
