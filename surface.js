// Plate I. Smooth the actual cell multiplicities for the printed wire mesh.
// The explorer in the essay uses the raw integer values.
(() => {
  const sizes = [12, 18, 24, 32, 48, 64]
  let index = 2
  const canvas = document.querySelector('#surface')
  const ctx = canvas.getContext('2d')
  const blue = '#153fb0', bg = '#faf8f1'
  function paint() {
    const n = sizes[index], counts = new Uint16Array(n*n+1)
    for(let i=1;i<=n;i++) for(let j=1;j<=n;j++) counts[i*j]++
    const m = 88, radius = Math.max(.61,n*.032)
    // A separable Gaussian kernel on the square, normalized near its edges.
    const kernel = Array.from({length:m+1},(_,i)=>{
      const x = 1+(n-1)*i/m, row = []
      let total=0
      for(let a=Math.max(1,Math.floor(x-3*radius));a<=Math.min(n,x+3*radius);a++){
        const w=Math.exp(-.5*((x-a)/radius)**2)
        row.push([a,w]); total+=w
      }
      return row.map(([a,w])=>[a,w/total])
    })
    let lo=Infinity, hi=0
    const grid = kernel.map(U=>kernel.map(V=>{
      let z=0
      for(const [a,w] of U) for(const [b,q] of V) z+=counts[a*b]*w*q
      lo=Math.min(z,lo);hi=Math.max(z,hi)
      return z
    }))
    const z = (i,j) => 12+226*((grid[i][j]-lo)/(hi-lo))**1.45
    const project=(u,v,h=0)=>[269+376*u-227*v,204+95*u+138*v-h]
    const point=(i,j)=>project(i/m,j/m,z(i,j))
    ctx.setTransform(canvas.width/690,0,0,canvas.height/486,0,0)
    ctx.clearRect(0,0,690,486)
    function line(points,color=blue,width=1,dash=[],fill=''){
      ctx.beginPath()
      for(const [x,y] of points)ctx.lineTo(x,y)
      if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
      ctx.lineJoin='round';ctx.strokeStyle=color;ctx.lineWidth=width
      ctx.setLineDash(dash);ctx.stroke()
    }
    const origin=project(0,0), far=project(1,1), r=project(1,0), l=project(0,1)
    for(let t=0;t<=12;t++){
      line([project(t/12,-.046),project(t/12,1.07)],'#96a4b9',.62,[1.7,3.1])
      line([project(-.06,t/12),project(1.065,t/12)],'#96a4b9',.62,[1.7,3.1])
    }
    for(const a of [l,r,origin,far])line([a,[a[0],a[1]-210]],'#8499be',.72,[4,5])
    line([r,far,l],blue,1)
    line([project(-.045,1),project(1.12,1)],blue,.82)
    line([project(1,-.064),project(1,1.13)],blue,.82)
    for(let i=0;i<=m;i++){
      if(i%4===0){
        line([project(i/m,1),project(i/m,1.023)],blue,.8)
        line([project(1,i/m),project(1.014,i/m)],blue,.8)
      }
    }
    // Render a strip at a time, from the far corner toward the reader.
    for(let j=0;j<m;j++){
      const back=[],front=[]
      for(let i=0;i<=m;i++){
        back.push(point(i,j));front.push(point(i,j+1))
      }
      line([...back,...front.slice().reverse()],bg,.22,[],bg)
      line(back,blue,j%4===0?1.32:.83)
      for(let i=0;i<=m;i++)line([back[i],front[i]],blue,i%4===0?1.18:.73)
      line(front,blue,j===m-1?1.6:.8)
    }
    for(let i=0;i<=m;i++){
      if(i%2===0){
        line([point(i,m),project(i/m,1)],blue,.68,[1,2.4])
        line([point(m,i),project(1,i/m)],blue,.68,[1,2.4])
      }
    }
    ctx.font='italic 22px Georgia,serif';ctx.fillStyle=blue
    ctx.fillText('a',467,464);ctx.fillText('b',364,469)
    ctx.font='italic 17px Georgia,serif';ctx.fillText('1',23,361);ctx.fillText('1',660,311)
    document.querySelector('#size').textContent='N = '+n
    canvas.setAttribute('aria-label','Smoothed multiplicity in the '+n+' by '+n+' multiplication table. Height measures how often a product appears, rescaled for this table.')
  }
  for(const button of document.querySelectorAll('[data-step]')){
    button.onclick=()=>{index=(index+Number(button.dataset.step)+sizes.length)%sizes.length;paint()}
  }
  paint()
})()
