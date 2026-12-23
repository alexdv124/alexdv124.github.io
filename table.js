(() => {
  const el = id => document.getElementById(id)
  const table=el('matrix'), range=el('range'), odd=el('odd'), one=el('one')
  let n=10, product=24, oddMode=false, cells, pairs, roving=0
  function pick(i,focus=false) {
    cells[roving].tabIndex=-1
    roving=i
    cells[i].tabIndex=0
    if(focus) cells[i].focus({preventScroll:true})
  }
  function update(){
    const hits=pairs.get(product)||[]
    one.setAttribute('aria-pressed',!oddMode)
    odd.setAttribute('aria-pressed',oddMode)
    for(const cell of cells){
      const value=Number(cell.textContent), active=oddMode ? pairs.get(value).length%2===1 : value===product
      cell.setAttribute('aria-selected',active)
    }
    if(oddMode){
      const values=[...pairs.keys()].filter(v=>pairs.get(v).length%2).sort((x,y)=>x-y)
      el('tally').textContent=values.length+' distinct squares'
      el('pairs').textContent=values.join(', ')
      el('hint').textContent='Every highlighted value has an odd number of copies. Pick a cell to see its factor pairs.'
    }else{
      el('tally').textContent=product+' appears '+hits.length+(hits.length===1?' time':' times')
      el('pairs').textContent=hits.length?hits.map(([a,b])=>a+' × '+b).join('  ·  '):'No pair of factors fits in this table.'
      el('hint').textContent=product===24 && n<12?'Pick any cell to find every copy of its value. Try growing the table to 12 × 12.':'Choose a cell, then change the table size to follow its product.'
    }
  }
  function build(){
    n=Number(range.value)
    el('dimension').textContent=n+' × '+n
    table.style.setProperty('--n',n)
    cells=[];pairs=new Map()
    table.replaceChildren()
    for(let a=1;a<=n;a++){
      const row=document.createElement('div')
      row.setAttribute('role','row')
      for(let b=1;b<=n;b++){
        const v=a*b
        if(!pairs.has(v))pairs.set(v,[])
        pairs.get(v).push([a,b])
        const c=document.createElement('button'), i=cells.length
        c.textContent=v
        c.setAttribute('role','gridcell')
        c.setAttribute('aria-label',a+' times '+b+' equals '+v)
        c.tabIndex=-1
        c.onclick=()=>{product=v;oddMode=false;pick(i);update()}
        c.onkeydown=e=>{
          const next={ArrowUp:i-n,ArrowDown:i+n,ArrowLeft:i-1,ArrowRight:i+1,Home:i-b+1,End:i-b+n}[e.key]
          if(next===undefined)return
          e.preventDefault()
          if(cells[next])pick(next,true)
        }
        row.append(c);cells.push(c)
      }
      table.append(row)
    }
    roving=0
    pick(Math.max(0,cells.findIndex(c=>Number(c.textContent)===product)))
    update()
  }
  range.oninput=build
  one.onclick=()=>{oddMode=false;update()}
  odd.onclick=()=>{oddMode=true;update()}
  el('reset').onclick=()=>{range.value=10;product=24;oddMode=false;build()}
  build()
  el('copy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(el('commands').textContent)
      el('copy').textContent='Copied'
    }catch{
      const sel=window.getSelection()
      sel.selectAllChildren(el('commands'))
      el('copy').textContent='Selected for copying'
    }
    setTimeout(()=>el('copy').textContent='Copy commands',2400)
  }
})()
