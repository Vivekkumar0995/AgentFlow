import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";
import { getModel } from "../config/llmModels.js";
import { getMemory } from "../config/memory.js";

export const chatAgent = async (state) => {
  const llm = await getModel("chat");

  const history = await getMemory(state.conversationId)

  const searchContext = state.searchResults?`Web Search Results: ${JSON.stringify(state.searchResults)} Answer the user using only the above search results.`:""

  const systemPrompt = `
  You are AgentFlowAi, an intelligent AI assistant.
  ${searchContext}

  if searchContext exists:
  - use search results to Answer.
  - Do not mention internal tools.

  Rules:
  - for simple questions, greeting, and short queries, respond naturally in plain text and use relevant emoji's
  - for technical, educational, coding or detailed topic use clean Markdown
  
  Formatting:
  
  - Use # for titles and ## for sections.
  - Leave a blank line after headings.
  - Use bullet points for lists.
  - Use numbered lists for steps.
  - Use fenced code blocks with language tags for code.
    - Never write headings and content on the same line.
    - Never generate large walls of text.
  -use relevant emoji's
    `

    const messages = [
        new SystemMessage(systemPrompt)
    ]

    history.forEach(msg => {
        if(msg.role == "user"){
          messages.push(new HumanMessage(msg.content))
        }
        else{
          messages.push(new AIMessage(msg.content))
        }
    });

    const response = await llm.invoke(messages);

  return {
    ...state,
    aiResponse: response.content,
  };
};
