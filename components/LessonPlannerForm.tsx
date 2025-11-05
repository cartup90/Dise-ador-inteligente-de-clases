
import React, { useState, FormEvent } from 'react';
import type { LessonPlanData } from '../types';
import { LoaderCircle, Wand2 } from './Icons';

interface LessonPlannerFormProps {
    onSubmit: (data: LessonPlanData) => void;
    initialData?: LessonPlanData | null;
    isLoading: boolean;
}

const LessonPlannerForm: React.FC<LessonPlannerFormProps> = ({ onSubmit, initialData, isLoading }) => {
    const [formData, setFormData] = useState<LessonPlanData>(initialData || {
        level: 'Secundario',
        subject: '',
        topic: '',
        duration: '',
        students: 25,
        objectives: '',
        resources: '',
        modality: 'Presencial',
        notes: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'students' ? parseInt(value) : value }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const formSections = [
        {
            title: "Información Básica",
            fields: [
                { name: "level", label: "Nivel educativo", type: "select", options: ["Primario", "Secundario", "Superior"] },
                { name: "subject", label: "Materia o espacio curricular", placeholder: "Ej. Matemática, Ciencias" },
                { name: "topic", label: "Tema o eje de la clase", placeholder: "Ej. El sistema solar" },
                { name: "duration", label: "Duración estimada", placeholder: "Ej. 80 minutos, 2 clases" },
            ]
        },
        {
            title: "Detalles Pedagógicos",
            fields: [
                { name: "students", label: "Cantidad aprox. de estudiantes", type: "number", min: 1 },
                { name: "objectives", label: "Objetivos o competencias", type: "textarea", placeholder: "¿Qué esperas que los estudiantes aprendan o puedan hacer?" },
            ]
        },
        {
            title: "Contexto y Recursos",
            fields: [
                { name: "resources", label: "Recursos disponibles", type: "textarea", placeholder: "Computadoras, proyector, pizarra, etc." },
                { name: "modality", label: "Modalidad", type: "select", options: ["Presencial", "Virtual", "Híbrida"] },
                { name: "notes", label: "Observaciones opcionales", type: "textarea", placeholder: "Aclaraciones sobre el grupo, estilo de enseñanza, etc." },
            ]
        }
    ];

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Diseña tu próxima clase</h2>
                <p className="mt-2 text-lg text-gray-600">Completa los siguientes campos y la IA creará un plan de clase a tu medida.</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-8">
                {formSections.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="bg-white p-6 md:p-8 rounded-lg shadow-md border border-gray-200">
                        <h3 className="text-xl font-semibold text-gray-800 border-b pb-3 mb-6">{section.title}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {section.fields.map(field => (
                                <div key={field.name} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                                    <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">
                                        {field.label}
                                    </label>
                                    {field.type === 'select' ? (
                                        <select
                                            id={field.name}
                                            name={field.name}
                                            value={formData[field.name as keyof LessonPlanData] as string}
                                            onChange={handleChange}
                                            className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                        >
                                            {field.options?.map(option => <option key={option} value={option}>{option}</option>)}
                                        </select>
                                    ) : field.type === 'textarea' ? (
                                        <textarea
                                            id={field.name}
                                            name={field.name}
                                            rows={3}
                                            value={formData[field.name as keyof LessonPlanData] as string}
                                            onChange={handleChange}
                                            placeholder={field.placeholder}
                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                        />
                                    ) : (
                                        <input
                                            type={field.type || 'text'}
                                            id={field.name}
                                            name={field.name}
                                            value={formData[field.name as keyof LessonPlanData] as any}
                                            onChange={handleChange}
                                            min={field.min}
                                            placeholder={field.placeholder}
                                            required={!['notes'].includes(field.name)}
                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
                
                <div className="pt-4 flex justify-end">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors"
                    >
                        {isLoading ? (
                            <>
                                <LoaderCircle className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" />
                                Generando...
                            </>
                        ) : (
                            <>
                                <Wand2 className="-ml-1 mr-2 h-5 w-5" />
                                Generar Plan de Clase
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default LessonPlannerForm;
