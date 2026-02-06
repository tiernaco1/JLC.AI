export interface WorksheetQuestion {
  number: number;
  question: string;
  marks: number;
  parts: string[];
  answer: string;
}

export interface Worksheet {
  title: string;
  subtitle: string;
  questions: WorksheetQuestion[];
}

export interface GenerateRequest {
  examLevel: "junior-cert" | "leaving-cert";
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  questionCount: number;
}
