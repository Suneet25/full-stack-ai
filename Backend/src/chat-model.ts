import { loadEnv } from "./env";
import { ChatOpenAI } from "@langchain/openai";
import { ChatGoogle } from "@langchain/google";
import { ChatGroq } from "@langchain/groq";

export const createChatModel = () => {
    loadEnv()
    const prefferedProvider = (process.env.provider ?? "").toLowerCase();
    const isOpenAIConfigured =  Boolean(process.env.OPEN_AI_API_KEY) ;
    const isGeminiAIConfigured =  Boolean(process.env.GEMINI_API_KEY) ;
    const isGroqAIConfigured =  Boolean(process.env.GROQ_API_KEY) ;

    const commonConfig = {
        temperature : 0
    } as const

    if(prefferedProvider === "openai" || (!prefferedProvider && isOpenAIConfigured) ){
        return {
            provider:"openai",
            model:new ChatOpenAI({
                ...commonConfig,
                apiKey:process.env.OPEN_AI_API_KEY,
                model:"gpt-5.4-mini"
            })
        }
    }
    if(prefferedProvider === "groqai" || (!prefferedProvider && isGroqAIConfigured) ){
        return {
            provider:"groqai",
            model:new ChatGroq({
                ...commonConfig,
                                apiKey:process.env.GROQ_API_KEY,

                model:"openai/gpt-oss-20b"
            })
        }
    }
    if(prefferedProvider === "geminiai" || (!prefferedProvider && isGeminiAIConfigured) ){
        return {
            provider:"geminiai",
            model:new ChatGoogle({
                ...commonConfig,
                                                apiKey:process.env.GEMINI_API_KEY,

                model:"gemini-3.5-flash"
            })
        }
    }
    throw new Error(`The AI provider ${prefferedProvider} is not available! , Please add the provider to use it`)
}