export interface Note {
  _id: string;
  title: string | null;
  content: string;
  color: string;
  createdAt: string;
  updatedAt: string;
}

export interface Event {
  _id: string;
  name: string;
  notes?: Note[];
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  statusCode: number;
  data: T;
  message: string;
  success: boolean;
}
