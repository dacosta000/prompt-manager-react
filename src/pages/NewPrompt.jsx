import ContentHeader from "../components/ContentHeader";
import NewPromptForm from "../components/Prompts/NewPromptForm";
const NewPrompt = ()=>{
    return(
        <>
         <ContentHeader title="Nuevo Prompt" />
         <NewPromptForm />
        </>
    )
}

export default NewPrompt;