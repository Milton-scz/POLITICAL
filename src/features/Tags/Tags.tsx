"use client";

import { Button } from "@/components/ui/button";
import TagsTable from "./components/TagsTable";
import { IProductsTableProps } from "./types";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Tags = ({ getTags }: IProductsTableProps) => {
  const [tag, setTag] = useState("");
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    setSearch(tag);
  };

  return (
    <div className="flex h-full flex-1 flex-col gap-4 py-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-1">
          <h2 className="text-2xl font-semibold tracking-tight">
            Reporte de interacciones basados en un Tag
          </h2>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <Input
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          placeholder="Escribe un tag..."
          className="flex-1 min-w-0 sm:w-[200px]"
        />
        <Button onClick={handleSearch} className="w-full sm:w-auto">
          Buscar
        </Button>
      </div>
      <TagsTable getTags={getTags} search={search} />
    </div>
  );
};

export default Tags;
