
export interface LessonPlanData {
    level: 'Primario' | 'Secundario' | 'Superior';
    subject: string;
    topic: string;
    duration: string;
    students: number;
    objectives: string;
    resources: string;
    modality: 'Presencial' | 'Virtual' | 'Híbrida';
    notes?: string;
}
