import getllmsresponse from "./src/llm.js";
let prompt = "what is gen ai ";
 
let response = await getllmsresponse(prompt);
console.log(response);