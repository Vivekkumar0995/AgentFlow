import { getModel } from "../config/llmModels.js"

export const router = async (state) => {

    if(state.agent && state.agent !== "auto"){
        return {
            ...state,
            agent:state.agent
        }
    }

    const llm = await getModel("router")
    const prompt = `You are an agent router.
        Available agents:
        - chat
        - search
        - coding
        - pdf
        - ppt
        - vision/image

        Rules:
            chat: General conversation,explanation,learning,questions.
            search: current events, latest information, news, recent developments, internet lookup.
            coding: Generate code, debug code, build projects, architecture, Api design
            pdf: questions about generate PDF's or document context
            ppt: questions about generate PPT's or ppt context
            vision: Generate Image, create image 

        return only one word:
        chat,search,coding,pdf,ppt,vision

        user Query: ${state.prompt}
    `

    const response = await llm.invoke(prompt)
    return {
        ...state,
        agent: response.content.trim().toLowerCase()
    }

}