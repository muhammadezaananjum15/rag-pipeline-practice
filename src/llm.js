import dotenv from "dotenv"
dotenv.config()
import { ChatGroq } from "@langchain/groq"

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
    apikey: process.env.GROQ_API_KEY,
})

let getllmsresponse = async (prompt) => {
    const aiMsg = await llm.invoke(prompt);
    return aiMsg.content;

};
    
export default getllmsresponse