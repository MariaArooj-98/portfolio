function setupCanvas(canvas) {
  const {width,height} = canvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const context = canvas.getContext("2d");
  context.scale(scale, scale);
  return {width,height,context};
}

const clusters = document.getElementById("clusters");
const clusterCanvas = document.getElementById("cluster-art");
const customers = [[.24,.3],[.49,.7],[.76,.46]].flatMap(([x,y],group) =>
  Array.from({length:24},(_,i)=>[x+.12*Math.sin(i*2.41+group)*Math.cos(i),y+.16*Math.cos(i*3.11+group)*Math.sin(i*2)]));
const distance = (a,b) => (a[0]-b[0])**2+(a[1]-b[1])**2;
function cluster(data,k) {
  let centers = [data[0]];
  while (centers.length<k) {
    const distanceFromCenters = point => Math.min(...centers.map(center=>distance(point,center)));
    centers.push(data.reduce((best,point)=>distanceFromCenters(point)>distanceFromCenters(best)?point:best));
  }
  const groups = () => data.map(point=>centers.reduce((best,center,i)=>
    distance(point,center)<distance(point,centers[best])?i:best,0));
  for (let iteration=0;iteration<18;iteration++) {
    const labels=groups();
    centers=centers.map((center,index)=>{
      const members=data.filter((_,i)=>labels[i]===index);
      return members.length ? [0,1].map(axis=>members.reduce((sum,point)=>sum+point[axis],0)/members.length) : center;
    });
  }
  return {centers,labels:groups()};
}
function drawClusters() {
  const {width,height,context:ctx}=setupCanvas(clusterCanvas);
  const palette=["#ef8fa0","#8ce9ce","#f7cf77","#afacff"];
  const x=value=>32+value*(width-55);
  const y=value=>height-30-value*(height-48);
  const {centers,labels}=cluster(customers,Number(clusters.value));
  ctx.strokeStyle="#ffffff35";
  for(let tick=0;tick<=5;tick++){
    const value=tick/5;
    ctx.beginPath();ctx.moveTo(x(value),y(0));ctx.lineTo(x(value),y(1));ctx.stroke();
    ctx.beginPath();ctx.moveTo(x(0),y(value));ctx.lineTo(x(1),y(value));ctx.stroke();
  }
  customers.forEach(([a,b],i)=>{
    ctx.fillStyle=palette[labels[i]];
    ctx.beginPath();ctx.arc(x(a),y(b),3,0,Math.PI*2);ctx.fill();
  });
  ctx.strokeStyle="white";
  centers.forEach(([a,b])=>ctx.strokeRect(x(a)-5,y(b)-5,10,10));
  const counts=centers.map((_,i)=>labels.filter(label=>label===i).length);
  document.getElementById("cluster-result").textContent=`${customers.length} simulated customers · Group sizes: ${counts.join(", ")}`;
}
clusters.addEventListener("change",drawClusters);

new ResizeObserver(drawClusters).observe(clusterCanvas);
