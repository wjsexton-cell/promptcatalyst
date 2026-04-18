import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Zap, CheckCircle, ArrowRight } from 'lucide-react';

// Add Next.js API route at /api/generate-prompt.js:
// import OpenAI from 'openai';
// export default async function handler(req,res){
// const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
// const q=req.body.question;
// const completion=await openai.chat.completions.create({
// model:'gpt-4.1-mini',
// messages:[{role:'system',content:'Turn user questions into expert-level ChatGPT prompts.'},{role:'user',content:q}]
// });
// res.status(200).json({prompt:completion.choices[0].message.content});
// }

export default function PromptServiceHomepage(){
  const [question,setQuestion]=useState('How do I market my online course?');
  const [generatedPrompt,setGeneratedPrompt]=useState('');
  const [loading,setLoading]=useState(false);

  async function generatePrompt(){
    setLoading(true);
    try{
      const res=await fetch('/api/generate-prompt',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({question})
      });
      const data=await res.json();
      setGeneratedPrompt(data.prompt || 'No prompt returned');
    }catch(e){
      setGeneratedPrompt('Error connecting to AI service.');
    }
    setLoading(false);
  }
  const features=[
    {icon: Sparkles, title:'Question-to-Prompt Intelligence', text:'Turn rough ideas into expertly engineered prompts optimized for stronger AI outputs.'},
    {icon: Zap, title:'Instant Prompt Upgrades', text:'Go from vague question to precise prompt in seconds.'},
    {icon: CheckCircle, title:'Built for Real Results', text:'Research, writing, coding, business strategy, and creative work.'}
  ];
  return (
    <div className='min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900'>
      <header className='sticky top-0 bg-white/80 backdrop-blur border-b z-50'>
        <div className='max-w-6xl mx-auto px-6 py-4 flex justify-between items-center'>
          <div className='font-bold text-xl'>PromptCatalyst AI</div>
          <nav className='hidden md:flex gap-6 text-sm'>
            <a href='#demo'>Live Demo</a>
            <a href='#features'>Features</a>
            <a href='#how'>How It Works</a>
            <a href='#testimonials'>Testimonials</a>
          </nav>
          <Button className='rounded-2xl'>Start Free</Button>
        </div>
      </header>

      <section className='max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center'>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full shadow bg-white mb-6'>
            <Sparkles className='w-4 h-4'/> AI Prompt Engineering
          </div>
          <h1 className='text-5xl md:text-7xl font-bold leading-tight mb-6'>Turn Any Question Into a Powerful ChatGPT Prompt</h1>
          <p className='text-xl text-slate-600 mb-8'>Stop getting weak AI answers. Paste a rough question and get a precision-engineered prompt designed for dramatically better results.</p>
          <div className='flex gap-4'>
            <Button size='lg' className='rounded-2xl'>Generate My First Prompt <ArrowRight className='ml-2 w-4 h-4'/></Button>
            <Button variant='outline' size='lg' className='rounded-2xl'>See Demo</Button>
          </div>
        </motion.div>
        <motion.div initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}}>
          <Card className='rounded-3xl shadow-2xl p-6'>
            <CardContent className='space-y-4'>
              <div className='bg-slate-100 p-4 rounded-2xl'>User Input: "Help me market my online course"</div>
              <div className='text-center text-3xl'>↓</div>
              <div className='bg-slate-900 text-white p-4 rounded-2xl'>Generated Expert Prompt: "Act as a digital marketing strategist...create a 90-day funnel..."</div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <section id='demo' className='max-w-5xl mx-auto px-6 py-20'>
        <Card className='rounded-3xl shadow-2xl'>
          <CardContent className='p-10'>
            <h2 className='text-4xl font-bold text-center mb-8'>Try the Prompt Engine</h2>
            <div className='grid gap-6'>
              <div>
                <label className='font-semibold block mb-2'>Enter your rough question</label>
                <textarea value={question} onChange={e=>setQuestion(e.target.value)} className='w-full border rounded-2xl p-4 bg-slate-50 min-h-32' />
              </div>
              <div className='text-center text-3xl'>↓</div>
              <div>
                <label className='font-semibold block mb-2'>Generated expert prompt</label>
                <div className='border rounded-2xl p-4 bg-slate-900 text-white min-h-40'>{generatedPrompt || 'Your generated expert prompt will appear here...'}</div>
              </div>
              <div className='text-center'><Button onClick={generatePrompt} size='lg' className='rounded-2xl'>{loading ? 'Generating...' : 'Generate My Prompt'}</Button></div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section id='features' className='max-w-6xl mx-auto px-6 py-20'>
        <h2 className='text-4xl font-bold text-center mb-12'>Why People Use PromptForge</h2>
        <div className='grid md:grid-cols-3 gap-8'>
          {features.map((f,i)=>{
            const Icon=f.icon;
            return <motion.div whileHover={{y:-8}} key={i}><Card className='rounded-3xl shadow-lg h-full'><CardContent className='p-8'><Icon className='w-10 h-10 mb-4'/><h3 className='text-2xl font-semibold mb-3'>{f.title}</h3><p className='text-slate-600'>{f.text}</p></CardContent></Card></motion.div>
          })}
        </div>
      </section>

      <section id='how' className='bg-white py-20'>
        <div className='max-w-5xl mx-auto px-6'>
          <h2 className='text-4xl font-bold text-center mb-12'>How It Works</h2>
          <div className='grid md:grid-cols-3 gap-8'>
            {['Paste Your Question','AI Engineers Your Prompt','Use It in ChatGPT'].map((s,i)=><Card key={i} className='rounded-3xl'><CardContent className='p-8 text-center'><div className='text-5xl font-bold mb-4'>{i+1}</div><h3 className='text-2xl'>{s}</h3></CardContent></Card>)}
          </div>
        </div>
      </section>

      <section className='max-w-6xl mx-auto px-6 py-20'>
        <Card className='rounded-3xl shadow-2xl overflow-hidden'>
          <CardContent className='p-12 grid md:grid-cols-2 gap-10 items-center'>
            <div>
              <h2 className='text-4xl font-bold mb-6'>Why Not Just Use ChatGPT Directly?</h2>
              <p className='text-slate-600 mb-4'>Because prompt quality determines output quality. Most users ask vague questions. Better prompts create better answers.</p>
              <ul className='space-y-3'>
                <li>✓ Better outputs</li><li>✓ Less trial and error</li><li>✓ Faster research and writing</li>
              </ul>
            </div>
            <div className='bg-slate-100 p-6 rounded-3xl'>
              <div className='grid grid-cols-3 font-bold mb-3'><div>Feature</div><div>You</div><div>Generic</div></div>
              <div className='grid grid-cols-3 py-2 border-t'><div>Custom Prompts</div><div>✓</div><div>—</div></div>
              <div className='grid grid-cols-3 py-2 border-t'><div>Expert Logic</div><div>✓</div><div>—</div></div>
              <div className='grid grid-cols-3 py-2 border-t'><div>Instant Results</div><div>✓</div><div>Limited</div></div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section id='testimonials' className='bg-slate-900 text-white py-20'>
        <div className='max-w-5xl mx-auto px-6 text-center'>
          <h2 className='text-4xl font-bold mb-12'>What Customers Say</h2>
          <div className='grid md:grid-cols-3 gap-8'>
            {['This saved me hours.','My ChatGPT outputs got dramatically better.','Like having a prompt engineer on demand.'].map((q,i)=><Card key={i} className='rounded-3xl bg-white text-slate-900'><CardContent className='p-8'>“{q}”</CardContent></Card>)}
          </div>
        </div>
      </section>

      <section className='py-24 text-center max-w-4xl mx-auto px-6'>
        <h2 className='text-5xl font-bold mb-6'>Start Generating Better Prompts Today</h2>
        <Button size='lg' className='rounded-2xl text-lg px-8 py-6'>Generate Your First Prompt Free</Button>
      </section>

      <footer className='border-t py-10 text-center text-slate-500'>© 2026 PromptCatalyst AI</footer>
    </div>
  )
}
