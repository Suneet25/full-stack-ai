import { createChatModel } from "./chat-model"
import { ResultSchema, ResultType } from "./schema";

export async function structuredOutput(query:string):Promise<ResultType> {
    
    const {model} = createChatModel();
    const system = "You are a concise assistant and return only the requested JSON";
    const user = `Summarize for a begineer:\n`+
    `${query}\n` + 
    `Return fields summary(Short Paragraph) , confidence (0..1)`;

    const structuredOutput = model.withStructuredOutput(ResultSchema)
        console.log("hmm",structuredOutput);

const result = await structuredOutput.invoke([
    {
        role:"system",
        content:system
    },
    {
        role:"user",
        content:user
    },
])

return result;
}