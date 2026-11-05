import dotenv from "dotenv"
import { ChatGroq } from "@langchain/groq"
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { ChatOpenRouter } from "@langchain/openrouter";

const configDirectory = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.resolve(configDirectory, "../.env") })
dotenv.config({ path: path.resolve(configDirectory, "../../../../.env") })

if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is missing")
}

const groq = new ChatGroq({
    model: "openai/gpt-oss-120b",
})


const gemini = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-pro",
})

const openrouter = new ChatOpenRouter({
    model: "deepseek/deepseek-chat",
    temperature: 0,
    maxTokens: 2500
})


export const getModel = async (agent) => {
    switch (agent) {
        case "chat":
            return groq;
        case "search":
            return groq;
        case "coding":
            return openrouter;
        
        default:
            return groq;
    }
}