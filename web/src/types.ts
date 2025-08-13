export type Question = {
    id: number;
    title: string;
    description?: string | null;
    type: string;
    options?: string | null;
    required: boolean;
  };
  
  export type Survey = {
    id: number;
    title: string;
    description?: string | null;
    questions: Question[];
  };
  