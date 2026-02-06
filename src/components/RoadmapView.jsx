import React, { useEffect, useRef } from 'react';

function renderTree(svg, tree){
  // simple top-down layout: compute positions by depth and index
  const nodes = [];
  function walk(n, depth, idxStore){
    const idx = idxStore[depth] = (idxStore[depth] || 0) + 1;
    nodes.push({id:n.id, title:n.title, depth, idx, children: (n.children||[]).map(c=>c.id)});
    (n.children||[]).forEach(ch=> walk(ch, depth+1, idxStore));
  }
  walk(tree,0,{});
  const maxDepth = Math.max(...nodes.map(n=>n.depth));
  const perLevel = [];
  for(let d=0; d<=maxDepth; d++) perLevel[d]=nodes.filter(n=>n.depth===d);

  const width = 800, levelHeight = 120, height = (maxDepth+1)*levelHeight + 60;

  // clear
  while(svg.firstChild) svg.removeChild(svg.firstChild);
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('width','100%');
  svg.setAttribute('height', height);

  const group = el('g'); svg.appendChild(group);

  const positions = {};
  perLevel.forEach((levelNodes, depth)=>{
    const slice = width / (levelNodes.length + 1);
    levelNodes.forEach((n,i)=>{
      const x = slice * (i+1);
      const y = 40 + depth*levelHeight;
      positions[n.id] = {x,y};
    });
  });

  // draw links
  nodes.forEach(n=>{
    const p = positions[n.id];
    (n.children||[]).forEach(cid=>{
      const cpos = positions[cid];
      if(!cpos) return;
      const path = el('path');
      path.setAttribute('d', `M ${p.x} ${p.y+20} C ${p.x} ${p.y+60} ${cpos.x} ${cpos.y-60} ${cpos.x} ${cpos.y-10}`);
      path.setAttribute('stroke', '#334155');
      path.setAttribute('fill','none');
      path.setAttribute('stroke-width','2');
      group.appendChild(path);
    })
  });

  // draw nodes
  nodes.forEach(n=>{
    const p = positions[n.id];
    const g = el('g');
    g.setAttribute('transform', `translate(${p.x-80}, ${p.y-18})`);

    const rect = el('rect');
    rect.setAttribute('width', 160);
    rect.setAttribute('height', 36);
    rect.setAttribute('rx',8);
    rect.setAttribute('fill','#0b1220');
    rect.setAttribute('stroke','#2b3440');
    rect.setAttribute('stroke-width',1);
    g.appendChild(rect);

    const text = el('text');
    text.setAttribute('x', 12);
    text.setAttribute('y', 22);
    text.setAttribute('fill', '#ebe7df');
    text.setAttribute('font-size', 12);
    text.textContent = n.title.length>30 ? n.title.slice(0,27)+'...' : n.title;
    g.appendChild(text);

    group.appendChild(g);
  });

  function el(tag){ return document.createElementNS('http://www.w3.org/2000/svg', tag); }
}

export default function RoadmapView({tree}){
  const ref = useRef();
  useEffect(()=>{
    const svg = ref.current;
    if(!svg) return;
    if(tree) renderTree(svg, tree);
    else { while(svg.firstChild) svg.removeChild(svg.firstChild); }
  },[tree]);
  return (
    <div style={{width:'100%', overflow:'auto'}}>
      <svg ref={ref}></svg>
    </div>
  )
}
