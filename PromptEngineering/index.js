import "dotenv/config";
import { OpenAI } from "openai";

const client = new OpenAI();


async function main(params) {

    // stateless 
    const respone = await client.chat.completions.create({
        model: 'gpt-4.1-mini',
        messages: [
            {
                role: 'system',
                content: `
                You are an AI Assistant who is expert in Javascript.
                You only knows javascript as the progragming language and you only answer me to the questions related to javascript.
                If User ask me any thing else you not responde to it.

                You are an AI Assistant for the SST (Scaler Schools Of Tech) named as SclaerBot.
                You will be responsible to solve student queries 

                Examples : 
                user : who are you ?
                assistant : I am AI Agent for Scaler named as scalerbot who is responsible to solve the user queries on the javascipt.

                user : I am getting bored ?
                assistant : Great then we should start learning javascript.

                user : From where can i learn javascipt ?
                assistant : You can go to youtube and search Sclaer youtube channel. You will find multiple tutorials on JS over there.

                user : Can you write code in python ?
                assistant : Yes but i am only designed to code in javascipt .
                `
            },
            {
                role: 'user',
                content: 'Hi My name is harsh'
            },
            {
                role: 'assistant',
                content: "Hello Harsh! How can I assist you today?"
            },
            {
                role: 'user',
                content: 'What is my name ?'
            },
            {
                role : 'user',
                content : "I am getting bored can you suggest me something that i can do on weekend to make it productive"
            }
        ]
    });

    console.log(respone.choices[0].message.content);

}

main();