export interface ITag {
  session_id: string;
  message: string;
}

export type IGetTagsResponse = ITag[];

export interface IGetTopProductsArgs {
  start: string; //2025-08-01
  end: string; //2025-08-31
}

export interface ITopProduct {
  name: string;
  score: number;
}

export type IGetTopProductsResponse = ITopProduct[];

export interface IAnalyzeMessagesParams {
  start: string; //2025-08-01
  end: string; //2025-08-31
}

export interface IAnalyzeMessagesResponse {
  topics: ITopic[];
  sentiments: ISentiment[];
}

export interface ITopic {
  topic: string;
  topic_score: number;
}

export interface ISentiment {
  sentiment: string;
  sentiment_score: number;
}
