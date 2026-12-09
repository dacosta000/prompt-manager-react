import { useState } from "react";
import { useParams, Link } from "react-router";
import ContentHeader from "../components/ContentHeader";
import {
    getPromptsFromFolder,
    updatePromptInFolder,
    deletePromptFromFolder,
    saveToLocalStorage
} from "../store";

const FolderDetail = () => {
    const { folderName } = useParams();
    const decodedFolder = decodeURIComponent(folderName);

    const [prompts, setPrompts] = useState(getPromptsFromFolder(decodedFolder));
    const [editingAlias, setEditingAlias] = useState(null);
    const [editAliasValue, setEditAliasValue] = useState("");
    const [editPromptValue, setEditPromptValue] = useState("");

    const startEdit = (item) => {
        setEditingAlias(item.alias);
        setEditAliasValue(item.alias);
        setEditPromptValue(item.prompt);
    };

    const handleUpdate = (oldAlias) => {
        if (/^\s*$/.test(editAliasValue) || /^\s*$/.test(editPromptValue)) return;

        updatePromptInFolder(
            decodedFolder,
            oldAlias,
            editAliasValue.trim(),
            editPromptValue.trim()
        );
        saveToLocalStorage();
        setPrompts([...getPromptsFromFolder(decodedFolder)]);
        setEditingAlias(null);
    };

    const handleDelete = (alias) => {
        deletePromptFromFolder(decodedFolder, alias);
        saveToLocalStorage();
        setPrompts([...getPromptsFromFolder(decodedFolder)]);
    };

    return (
        <>
            <ContentHeader title={`Carpeta: ${decodedFolder}`} />

            <div className="mb-4">
                <Link to="/" className="text-sm font-bold text-primary-400 hover:underline">
                    ← Volver a carpetas
                </Link>
            </div>

            {prompts.length === 0 ? (
                <p>No hay prompts en esta carpeta. Ve al menú "+" para crear uno.</p>
            ) : (
                <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {prompts.map((item) => (
                        <div
                            key={item.alias}
                            className="p-4 bg-[#faf9fd] border border-[#ddd8ee] rounded-xl flex flex-col gap-3"
                        >
                            {editingAlias === item.alias ? (
                                <>
                                    <input
                                        type="text"
                                        value={editAliasValue}
                                        onChange={(e) => setEditAliasValue(e.target.value)}
                                        className="h-10 px-3 bg-white border border-primary-400 rounded-lg text-sm font-bold"
                                    />
                                    <textarea
                                        rows={3}
                                        value={editPromptValue}
                                        onChange={(e) => setEditPromptValue(e.target.value)}
                                        className="p-3 bg-white border border-primary-400 rounded-lg text-sm"
                                    />
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => handleUpdate(item.alias)}
                                            className="px-4 py-1.5 bg-primary-400 text-white text-xs font-bold rounded-lg cursor-pointer"
                                        >
                                            Guardar cambios
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setEditingAlias(null)}
                                            className="px-4 py-1.5 bg-gray-200 text-gray-700 text-xs font-bold rounded-lg cursor-pointer"
                                        >
                                            Cancelar
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <h3 className="m-0 text-base font-extrabold text-[#35304f]">
                                        {item.alias}
                                    </h3>
                                    <p className="m-0 text-sm text-[#625e72] whitespace-pre-wrap">
                                        {item.prompt}
                                    </p>
                                    <div className="flex gap-2 mt-auto pt-2 border-t border-[#ece9f3]">
                                        <button
                                            type="button"
                                            onClick={() => startEdit(item)}
                                            className="px-3 py-1.5 bg-primary-400/10 text-primary-400 text-xs font-bold rounded-lg cursor-pointer hover:bg-primary-400 hover:text-white"
                                        >
                                            Editar
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(item.alias)}
                                            className="px-3 py-1.5 bg-red-100 text-red-600 text-xs font-bold rounded-lg cursor-pointer hover:bg-red-600 hover:text-white"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </section>
            )}
        </>
    );
};

export default FolderDetail;