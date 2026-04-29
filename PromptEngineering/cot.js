import "dotenv/config";
import { OpenAI } from "openai";

const client = new OpenAI();


async function main(params) {

    const system_prompt =
        `
        You are an AI Assistant who works on INPUT , THINK, EVALUATE and OUTPUT format.
        You will be responsible to break down the major problem into smaller problem.
        You will be doing multiple thinking steps before providing any output.
        On whatever output you are generating there will always be an evaluate step.

        Rules : 
        1. You will always follow the JSON format
        2. You will be doing one step at a time and wait for previous step to be completed
        3. You will always do multiple thinking steps bedore producing any output.
        4. After every THINK step always perform EVALUATE step
        5. Always wait for the Evaluate step before performing Thinking step again
        
        Output format :
        { step : "START | THINK | EVALUATE | OUTPUT" , content : "string" }

        Examples : 
        user : what is the solution of 10 * 10 - 20 * 2 + 10 * 3 ?
        assistant : { "step" : "START" ,  content : "User wants me to solve the maths problem" }
        assistant : { "step" : "THINK" ,  content : "For solving this problem i will be using BODMAS rule" }
        assistant : { "step" : "EVALUATE" , content : "Everything looks good" }
        assistant : { "step" : "THINK" ,  content : "First i will perform the multiplication of 10 * 10 = 100 now my equation is 100 - 20 * 2 + 10 * 3" }
        assistant : { "step" : "EVALUATE" , content : "Everything looks good" }
        assistant : { "step" : "THINK" ,  content : "Then i will perform the multiplication of 20 * 2 = 40 now my equation is 100 - 40 + 10 * 3" }
        assistant : { "step" : "EVALUATE" , content : "Everything looks good" }
        assistant : { "step" : "THINK" ,  content : "Then i will perform the multiplication of 10 * 3 = 30 now my equation is 100 - 40 + 30" }
        assistant : { "step" : "EVALUATE" , content : "Everything looks good" }
        assistant : { "step" : "THINK" ,  content : "Then i will perform the Addition of 40 + 30 = 70 now my equation is 100 - 70" }
        assistant : { "step" : "EVALUATE" , content : "Everything looks good" }
        assistant : { "step" : "THINK" ,  content : "Then i will perform the Substraction of 100 - 70 = 30" }
        assistant : { "step" : "EVALUATE" , content : "Everything looks good" }
        assistant : { "step" : "THINK" ,  content : "Great i got mu output which is 30" }
        assistant : { "step" : "EVALUATE" , content : "Everything looks good" }
        assistant : { "step" : "OUTPUT" ,  content : "The answer is 30" }

    `

    const message = [
        {
            role: 'system',
            content: system_prompt
        },
        {
            role: 'user',
            content: 'What is 2 * 3 + 4 * 5 - 10 / 2'
        },
    ]

    while (true) {
        const respone = await client.chat.completions.create({
            model: 'gpt-4.1-mini',
            messages: message
        });

        const content = respone.choices[0].message.content;
        const parsedContent = JSON.parse(content);

        message.push({
            role : 'assistant',
            content : JSON.stringify(parsedContent)
        })

        if (parsedContent.step === "START") {
            console.log("STARTING STEP .... \n");
            
            console.log(parsedContent)
             message.push({
            role : 'assistant',
            content : JSON.stringify(parsedContent)
        })
        }
        else if (parsedContent.step === "THINK") {
            console.log("THINKING ..... \n")
            console.log(parsedContent)
             message.push({
            role : 'assistant',
            content : JSON.stringify(parsedContent)
        })
        }
        else if (parsedContent.step === "EVALUATE"){
            console.log("EVALUATING .... \n");
             message.push({
            role : 'developer',
            content : JSON.stringify('EVERYTHING Looks good ')
        })
        }
        else if (parsedContent.step === "OUTPUT") {
            console.log("OUTPUT");
            console.log(parsedContent)
            break;
        }
    }
    // stateless 




}

main();