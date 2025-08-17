
/**
 * Vetrova API (Fast) — Wikipedia-powered demo
 * Endpoints:
 *  POST /search {query} -> { case_studies: [...] }
 *  POST /auth/signup, /auth/login -> demo tokens
 *  GET  /user/profile -> demo user
 */
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());               // Enable CORS for the frontend
app.use(express.json());       // Parse JSON bodies

// --- Auth (demo only) ---
app.post('/auth/signup', (req,res)=>{
  const {name,email} = req.body || {};
  return res.json({success:true, token:'demo-token', user:{name:name||'Guest', email: email||'guest@example.com'}});
});
app.post('/auth/login', (req,res)=>{
  const {email} = req.body || {};
  return res.json({success:true, token:'demo-token', user:{name: email?.split('@')[0]||'User', email: email||'user@example.com'}});
});
app.get('/user/profile', (req,res)=>{
  return res.json({success:true, user:{name:'Demo User', email:'demo@example.com', picture:null}});
});

// --- Helpers ---
async function wikiSearch(query){
  // Use Wikipedia search API (CORS friendly on server), then fetch page summaries
  const searchURL = `https://en.wikipedia.org/w/api.php?action=query&list=search&srprop=snippet&format=json&origin=*&srlimit=3&srsearch=${encodeURIComponent(query)}`;
  const r = await fetch(searchURL);
  if(!r.ok) throw new Error(`Wikipedia status ${r.status}`);
  const j = await r.json();
  const results = j?.query?.search || [];

  const pages = await Promise.all(results.map(async (hit)=>{
    const title = hit.title;
    const summaryURL = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
    const s = await fetch(summaryURL);
    const sj = await s.json();

    return {
      title,
      date: new Date().toISOString().slice(0,10),
      author: 'Wikipedia contributors',
      summary: sj.extract || hit.snippet || '',
      image_url: sj.thumbnail?.source || null,
      content: `<p>${sj.extract || ''}</p>`,
      tags: ['Wikipedia','Reference','Overview'],
      sources: [
        {title: `Wikipedia: ${title}`, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`, type: 'Wikipedia'}
      ]
    };
  }));

  return pages;
}

// --- Search endpoint ---
app.post('/search', async (req,res)=>{
  try{
    const {query} = req.body || {};
    if(!query || !query.trim()) return res.json({case_studies:[]});
    const pages = await wikiSearch(query.trim());
    return res.json({case_studies: pages});
  }catch(err){
    console.error(err);
    return res.status(500).json({error:true, message: err.message});
  }
});

app.listen(PORT, ()=>{
  console.log(`Vetrova API listening on http://127.0.0.1:${PORT}`);
});
