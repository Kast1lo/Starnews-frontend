export interface CreateArticleDto {
  title: string;
  content: string;
  expert: string;
  image?: string;
  isPublished?: boolean;
  categoryId?: number;
}