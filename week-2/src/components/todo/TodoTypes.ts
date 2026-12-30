export type TaskType = {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: number;
  completedAt: number | null; 
};
