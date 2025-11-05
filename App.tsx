
import React, { useState, useCallback, useRef } from 'react';
import type { LessonPlanData } from './types';
import LessonPlannerForm from './components/LessonPlannerForm';
import LessonPlanDisplay from './components/LessonPlanDisplay';
import { generateLessonPlan, generateComplementaryResources } from './services/geminiService';
import { BookOpen, BrainCircuit } from './components/Icons';

declare const jspdf: any;
declare const html2canvas: any;

const App: React.FC = () => {
    const [view, setView] = useState<'form' | 'plan'>('form');
    const [formData, setFormData] = useState<LessonPlanData | null>(null);
    const [lessonPlan, setLessonPlan] = useState<string | null>(null);
    const [complementaryResources, setComplementaryResources] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isGeneratingResources, setIsGeneratingResources] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const planDisplayRef = useRef<HTMLDivElement>(null);

    const handleGeneratePlan = useCallback(async (data: LessonPlanData) => {
        setIsLoading(true);
        setError(null);
        setLessonPlan(null);
        setComplementaryResources(null);
        setFormData(data);
        try {
            const plan = await generateLessonPlan(data);
            setLessonPlan(plan);
            setView('plan');
        } catch (e) {
            console.error(e);
            setError('Hubo un error al generar el plan de clase. Por favor, inténtalo de nuevo.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleGenerateResources = useCallback(async () => {
        if (!lessonPlan) return;
        setIsGeneratingResources(true);
        setError(null);
        try {
            const resources = await generateComplementaryResources(lessonPlan);
            setComplementaryResources(resources);
        } catch (e) {
            console.error(e);
            setError('Hubo un error al generar los recursos complementarios.');
        } finally {
            setIsGeneratingResources(false);
        }
    }, [lessonPlan]);


    const handleEdit = () => {
        setView('form');
    };

    const handleNew = () => {
        setFormData(null);
        setLessonPlan(null);
        setComplementaryResources(null);
        setError(null);
        setView('form');
    };

    const handleDownloadPdf = () => {
        const element = planDisplayRef.current;
        if (element) {
            const { jsPDF } = jspdf;
            html2canvas(element, { scale: 2 }).then((canvas: any) => {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('p', 'mm', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = pdf.internal.pageSize.getHeight();
                const imgWidth = canvas.width;
                const imgHeight = canvas.height;
                const ratio = imgWidth / imgHeight;
                const widthInPdf = pdfWidth;
                const heightInPdf = widthInPdf / ratio;
                let heightLeft = heightInPdf;
                let position = 0;

                pdf.addImage(imgData, 'PNG', 0, position, widthInPdf, heightInPdf);
                heightLeft -= pdfHeight;

                while (heightLeft > 0) {
                    position = heightLeft - heightInPdf;
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 0, position, widthInPdf, heightInPdf);
                    heightLeft -= pdfHeight;
                }
                
                pdf.save('plan_de_clase.pdf');
            });
        }
    };


    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-3xl">📘</span>
                        <h1 className="text-xl md:text-2xl font-bold text-gray-800">
                            Generador de Planes de Clase
                        </h1>
                    </div>
                     <a href="https://ai.google.dev" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary">
                        Powered by Gemini <BrainCircuit className="w-5 h-5" />
                    </a>
                </div>
            </header>

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mb-6" role="alert">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}

                {view === 'form' ? (
                    <LessonPlannerForm 
                        onSubmit={handleGeneratePlan} 
                        initialData={formData} 
                        isLoading={isLoading} 
                    />
                ) : (
                    lessonPlan && (
                        <LessonPlanDisplay
                            ref={planDisplayRef}
                            planContent={lessonPlan}
                            complementaryResources={complementaryResources}
                            onEdit={handleEdit}
                            onNew={handleNew}
                            onDownloadPdf={handleDownloadPdf}
                            onGenerateResources={handleGenerateResources}
                            isGeneratingResources={isGeneratingResources}
                        />
                    )
                )}
            </main>
             <footer className="text-center py-4 mt-8 text-sm text-gray-500">
                <p>&copy; {new Date().getFullYear()} Generador de Planes de Clase. Una herramienta para educadores.</p>
            </footer>
        </div>
    );
};

export default App;
