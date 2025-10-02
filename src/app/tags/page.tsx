"use client";

import Tags from "@/features/Tags";
import { agentService } from "@/shared/services/agent/agent.service";

const TagsPage = () => {
  const getTags = agentService.getTags;

  return <Tags getTags={getTags} />;
};

export default TagsPage;
