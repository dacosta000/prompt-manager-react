import { useState } from "react";
import { useNavigate } from "react-router";
import { getFolders, savePromptToFolder, saveToLocalStorage } from "../../store";

const NewPromptForm = () => {
    const folders = getFolders();
    const navigate = useNavigate();

    const [selectedFolder, setSelectedFolder] = useState(folders[0]?.name || "");
    const [alias, setAlias] = useState("");
    const [promptText, setPromptText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedFolder || /^\s*$/.test(alias) || /^\s*$/.test(promptText)) return;

        savePromptToFolder(selectedFolder, alias.trim(), promptText.trim());
        saveToLocalStorage();
        navigate(`/folder/${encodeURIComponent(selectedFolder)}`);
    };

    if (folders.length === 0) {
        return <p>Primero crea una carpeta en el Inicio para poder agregar prompts.</p>;
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-xl">
            <div className="flex flex-col gap-1">
                <label className="text-sm font-bold text-[#35304f]">Carpeta</label>
                <select
                    value={selectedFolder}
                    onChange={(e) => setSelectedFolder(e.target.value)}
                    className="h-11 px-4 bg-[#faf9fd] border border-[#ddd8ee] rounded-[10px] text-sm font-semibold"
                >
                    {folders.map((fld) => (
                        <option key={fld.name} value={fld.name}>
                            {fld.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-sm font-bold text-[#35304f]">Alias del Prompt</label>
                <input
                    type="text"
                    value={alias}
                    onChange={(e) => setAlias(e.target.value)}
                    placeholder="Ej: Resumen de clase"
                    className="h-11 px-4 bg-[#faf9fd] border border-[#ddd8ee] rounded-[10px] text-sm font-semibold"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-sm font-bold text-[#35304f]">Contenido del Prompt</label>
                <textarea
                    rows={4}
                    value={promptText}
                    onChange={(e) => setPromptText(e.target.value)}
                    placeholder="Escribe aquí el texto de tu prompt..."
                    className="p-4 bg-[#faf9fd] border border-[#ddd8ee] rounded-[10px] text-sm"
                />
            </div>

            <button
                type="submit"
                className="self-start px-6 py-2.5 bg-primary-400 text-white font-bold rounded-[10px] cursor-pointer hover:opacity-90"
            >
                Guardar Prompt
            </button>
        </form>
    );
};

export default NewPromptForm;