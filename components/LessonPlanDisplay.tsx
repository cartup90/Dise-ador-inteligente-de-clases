
import React, { forwardRef } from 'react';
import { Download, Edit, FilePlus, LoaderCircle, Sparkles } from './Icons';

// Using a simple markdown-to-html-like replacer to avoid heavy dependencies
// It's not a full markdown parser, but it's enough for the expected output.
const SimpleMarkdown: React.FC<{ text: string }> = ({ text }) => {
    const formattedText = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
        .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic
        .replace(/`([^`]+)`/g, '<code class="bg-gray-200 text-sm rounded px-1 py-0.5">$1</code>') // Inline code
        .split('\n')
        .map(line => {
            if (line.startsWith('### ')) return `<h3>${line.substring(4)}</h3>`;
            if (line.startsWith('## ')) return `<h2>${line.substring(3)}</h2>`;
            if (line.startsWith('# ')) return `<h1>${line.substring(2)}</h1>`;
            if (line.startsWith('▪')) return `<li><span class="mr-2">▪</span>${line.substring(1).trim()}</li>`;
            if (line.startsWith('- ')) return `<li><span class="mr-2">•</span>${line.substring(1).trim()}</li>`;
            if (line.trim() === '---') return '<hr class="my-4" />';
            return line;
        })
        .join('<br />')
        .replace(/<br \/><li>/g, '<li>')
        .replace(/<br \/>(<br \/>)+/g, '<br />');

    // Group list items
    const groupedHtml = formattedText.replace(/(<li>.*?<\/li>)(?!(<br \s*\/?>)*<li>)/g, '$1</ul>').replace(/(<li>.*?<\/li>)/, '<ul>$1');

    return <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: groupedHtml }} />;
};


interface LessonPlanDisplayProps {
    planContent: string;
    complementaryResources: string | null;
    onEdit: () => void;
    onNew: () => void;
    onDownloadPdf: () => void;
    onGenerateResources: () => void;
    isGeneratingResources: boolean;
}

const LessonPlanDisplay = forwardRef<HTMLDivElement, LessonPlanDisplayProps>(
    ({ planContent, complementaryResources, onEdit, onNew, onDownloadPdf, onGenerateResources, isGeneratingResources }, ref) => {
        return (
            <div>
                 <div className="bg-white/60 backdrop-blur-sm p-4 rounded-lg shadow-md border border-gray-200 sticky top-4 z-10 flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-8">
                    <button onClick={onNew} className="btn-secondary">
                        <FilePlus className="w-5 h-5 mr-2" />
                        Nueva Clase
                    </button>
                    <button onClick={onEdit} className="btn-secondary">
                        <Edit className="w-5 h-5 mr-2" />
                        Editar Información
                    </button>
                    <button onClick={onDownloadPdf} className="btn-secondary">
                        <Download className="w-5 h-5 mr-2" />
                        Descargar PDF
                    </button>
                    <button 
                        onClick={onGenerateResources} 
                        disabled={isGeneratingResources}
                        className="btn-primary"
                    >
                        {isGeneratingResources ? (
                            <>
                                <LoaderCircle className="animate-spin w-5 h-5 mr-2" />
                                Generando...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-5 h-5 mr-2" />
                                Generar Recursos
                            </>
                        )}
                    </button>
                </div>

                <div ref={ref} className="bg-white p-8 md:p-12 rounded-lg shadow-lg border border-gray-200">
                    <div className="space-y-6 lesson-plan-content text-gray-700">
                        <SimpleMarkdown text={planContent} />

                         {complementaryResources && (
                            <div className="mt-12 pt-8 border-t-2 border-dashed border-gray-300">
                                <h2 className="text-2xl font-bold mb-4 text-gray-800">✨ Recursos Complementarios</h2>
                                <div className="space-y-6">
                                    <SimpleMarkdown text={complementaryResources} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <style>{`
                    .btn-primary {
                        display: inline-flex; align-items: center; justify-content: center; padding: 0.75rem 1.25rem; background-color: #2563EB; color: white; font-weight: 500; border-radius: 0.375rem; transition: background-color 0.2s; border: 1px solid transparent;
                    }
                    .btn-primary:hover { background-color: #1D4ED8; }
                    .btn-primary:disabled { background-color: #60A5FA; cursor: not-allowed; }

                    .btn-secondary {
                         display: inline-flex; align-items: center; justify-content: center; padding: 0.75rem 1.25rem; background-color: white; color: #374151; font-weight: 500; border-radius: 0.375rem; transition: background-color 0.2s, color 0.2s; border: 1px solid #D1D5DB; box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
                    }
                    .btn-secondary:hover { background-color: #F9FAFB; }

                    .lesson-plan-content h1, .lesson-plan-content h2, .lesson-plan-content h3 { font-weight: 700; color: #111827; margin-bottom: 0.5em; margin-top: 1.25em; }
                    .lesson-plan-content h1 { font-size: 1.875rem; }
                    .lesson-plan-content h2 { font-size: 1.5rem; }
                    .lesson-plan-content h3 { font-size: 1.25rem; }
                    .lesson-plan-content strong { font-weight: 600; }
                    .lesson-plan-content ul { padding-left: 1rem; list-style-type: none; }
                    .lesson-plan-content li { margin-bottom: 0.5rem; display: flex; align-items: flex-start; }
                    .lesson-plan-content p { line-height: 1.6; }
                `}</style>
            </div>
        );
    }
);

LessonPlanDisplay.displayName = 'LessonPlanDisplay';

export default LessonPlanDisplay;
