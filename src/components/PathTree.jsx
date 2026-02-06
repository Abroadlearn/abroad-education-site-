import React, { useState, useMemo } from 'react';

function Node({node, checked, onToggle, level=0}){
  return (
    <div style={{marginLeft: level * 14, padding: '6px 0'}}>
      <label style={{display:'flex', gap:8, alignItems:'flex-start'}}>
        <input type="checkbox" checked={checked} onChange={() => onToggle(node)} />
        <div>
          <div style={{fontWeight:700, color:'#fff', fontSize:14}}>{node.title}</div>
          {node.description ? <div style={{color:'#d4cfbe', fontSize:12}}>{node.description}</div> : null}
        </div>
      </label>
      {node.children && node.children.map(child => (
        <Node key={child.id} node={child} checked={checked} onToggle={onToggle} level={level+1} />
      ))}
    </div>
  )
}

export default function PathTree({data}){
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [interest, setInterest] = useState('');

  function toggleNode(node){
    const copy = new Set(selectedIds);
    if(copy.has(node.id)) copy.delete(node.id); else copy.add(node.id);
    setSelectedIds(copy);
  }

  // collect all nodes flat
  const flat = useMemo(()=>{
    const res = [];
    function walk(n){ res.push(n); if(n.children) n.children.forEach(walk); }
    walk(data);
    return res;
  },[data]);

  const suggested = useMemo(()=>{
    if(!interest) return [];
    const q = interest.toLowerCase();
    return flat.filter(n => (n.topics || []).some(t => t.toLowerCase().includes(q))).slice(0,6);
  },[interest,flat]);

  function buildRoadmap(){
    // produce compact tree with only selected nodes and their ancestors
    const idSet = new Set(selectedIds);
    // include root if none selected
    if(idSet.size===0){ alert('Select at least one node to generate roadmap.'); return null; }
    function prune(node){
      const include = idSet.has(node.id) || (node.children||[]).some(c=>prune(c));
      if(!include) return null;
      return {
        id: node.id, title: node.title, children: (node.children||[]).map(prune).filter(Boolean)
      }
    }
    return prune(data);
  }

  return (
    <div style={{display:'flex', gap:20}}>
      <div style={{flex:'1 1 420px', background:'#111', padding:18, borderRadius:8}}>
        <h3 style={{color:'#ebe7df', margin:0}}>{data.title}</h3>
        <div style={{color:'#b8b3a8', fontSize:13, marginTop:6}}>{data.description}</div>

        <div style={{marginTop:14}}>
          {data.children && data.children.map(node=> (
            <div key={node.id} style={{marginTop:8}}>
              <Node node={node} checked={selectedIds.has(node.id)} onToggle={toggleNode} />
            </div>
          ))}
        </div>

        <div style={{marginTop:12}}>
          <label style={{color:'#d4cfbe', fontSize:13}}>Search interest to suggest topics</label>
          <input value={interest} onChange={e=>setInterest(e.target.value)} placeholder="e.g. React, SQL" style={{width:'100%', padding:8, marginTop:6, borderRadius:6, border:'1px solid #333', background:'#0f0f0f', color:'#ebe7df'}} />
        </div>

        {suggested.length>0 && (
          <div style={{marginTop:12, background:'#141414', padding:10, borderRadius:6}}>
            <div style={{color:'#7ab8e8', fontWeight:700}}>Suggested based on interest</div>
            <ul style={{color:'#b8b3a8', marginTop:8}}>
              {suggested.map(s=> <li key={s.id}>{s.title} — <span style={{color:'#999'}}>{(s.topics||[]).join(', ')}</span></li>)}
            </ul>
          </div>
        )}

        <div style={{marginTop:14, display:'flex', gap:10}}>
          <button onClick={()=>{
            const roadmap = buildRoadmap();
            if(!roadmap) return;
            // custom event to send roadmap up
            const ev = new CustomEvent('roadmapGenerated', {detail: roadmap});
            window.dispatchEvent(ev);
          }} style={{padding:'10px 14px', borderRadius:8, background:'#3b82f6', color:'#fff', border:'none'}}>Generate Roadmap</button>

          <button onClick={()=>{
            setSelectedIds(new Set());
            setInterest('');
          }} style={{padding:'10px 14px', borderRadius:8, background:'#333', color:'#fff', border:'none'}}>Reset</button>
        </div>

      </div>

      <div style={{flex:'1 1 520px'}}>
        <div id="roadmap-container" style={{background:'#000', padding:16, borderRadius:8, minHeight:420}}>
          <div style={{color:'#ebe7df', fontWeight:700, marginBottom:10}}>Roadmap Preview</div>
          <div style={{color:'#b8b3a8', fontSize:13, marginBottom:10}}>After selecting nodes, click "Generate Roadmap" to see a simplified visual map.</div>
          <div id="roadmap-canvas"></div>
        </div>
      </div>
    </div>
  )
}
