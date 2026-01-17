import { Article } from "./wjst.model";

export interface NewsResponse {
  status: string;
  totalResults: number;
  articles: Article[];
}