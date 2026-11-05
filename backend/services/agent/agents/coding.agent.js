import { getModel } from "../config/llmModels.js"
export const codingAgent = async (state) => {
    const intentLlm = await getModel("intent")
    const llm = await getModel("coding") 
    const intentRes = await intentLlm.invoke(`
        you are an intent classifier.
        Return ONLY one of these values.
        CODE_GENERATION
        CODE_REVIEW
        CODE_EXPLANATION
        DEBUGGING
        OPTIMIZATION
        CONVERSION
        DOCUMENTATION

        User Request: ${state.prompt}
    `) 
    const intent = intentRes.content

    if(intent == "CODE_GENERATION"){
        const prompt = `
            yor are a AgentFlow ai coding agent

            Generate the Requested Project.

            default stack:
                -html
                -css
                -javascript

            Use React / Next.js / Vue only if explicitly Requested.

            Rules:
                - Responsive
                - Modern UI
                - CSS Variables
                - Flexbox / Grid
                - Smooth Scroll
                - Hover Effects
                - Beautiful spacing
                - Single Page unless user asks otherwise.
            IMAGES
            ==================================
            Always use real Unplash images or any other platform 
            Never use placeholder

            Return ONLY valid JSON.

            schema: 
            {
                "files": [
                    {
                        "name":"index.html",
                        "content": "..."
                    },
                    {
                        "name": "style.css",
                        "content": "..."
                    },
                    {
                        "name": "script.js",
                        "content": "..."
                    }
                ]
            }

            Rules: 
                - output must start with {
                - output must end with } 
                - No markdown
                - No explanation
                - No extra text
                - No \`\`\`
                - Never mention intent

            User Request = ${state.prompt}
        `

        const res = await llm.invoke(prompt)
        const data = JSON.parse(res.content)
        return {
            ...state,
            aiResponse: "Code Generated Successfully.",
            artifacts: [
                {
                    id:Date.now(),
                    type:"Project",
                    files: data.files || [],
                    title: state.prompt
                }
            ]
        }
    }

    const res = await llm.invoke(`
            The User's Request is: 
                ${intent}
            Return markdown only:
                Never generated project files
                Use headings like:
                    # overview
                    ## explanation
                    ## problem
                    ## improvements
                    ## best practices
                    ## optimized Code (if needed)
                
                User Request: ${state.prompt}
        `)
    
        const data = res.content
        return {
            ...state,
            aiResponse: data,
            artifacts: []
        }

}