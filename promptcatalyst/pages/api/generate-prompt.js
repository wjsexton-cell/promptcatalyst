import OpenAI from 'openai';

const openai = new OpenAI({
 apiKey: process.env.OPENAI_API_KEY
});

export default async function handler(req,res){

 if(req.method !== 'POST'){
   return res.status(405).json({error:'Method not allowed'});
 }

 try {

   const { question } = req.body;

   const completion = await openai.chat.completions.create({
     model:'gpt-4.1-mini',
     messages:[
      {
       role:'system',
       content:'Convert user questions into expert-level ChatGPT prompts.'
      },
      {
       role:'user',
       content: question
      }
     ]
   });

   res.status(200).json({
     prompt: completion.choices[0].message.content
   });

 } catch(error){

   res.status(500).json({
     error:'Generation failed'
   });

 }

}