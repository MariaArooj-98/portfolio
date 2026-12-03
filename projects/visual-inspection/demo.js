const surface = document.getElementById("surface");
const visionMode = document.getElementById("vision-mode");
const visionCanvas = document.getElementById("vision-art");
function surfacePixels(kind, width, height) {
  return Float32Array.from({length:width*height}, (_,index) => {
    const x=index%width, y=Math.floor(index/width);
    const noise = 8*Math.sin(index*12.9898) + 7*Math.cos(y*4.29);
    const seam = kind === "scratch" ? 92*Math.exp(-((x-width*.48-y*.35)**2)/2) : 0;
    const pit = kind === "pit" ? 125*Math.exp(-((x-width*.58)**2+(y-height*.46)**2)/50) : 0;
    return 134 + 25*Math.sin(x/width*Math.PI) + noise - seam - pit;
  });
}
function edgeStrength(pixels, index, width) {
  const gx = pixels[index-width+1]+2*pixels[index+1]+pixels[index+width+1] -
    pixels[index-width-1]-2*pixels[index-1]-pixels[index+width-1];
  const gy = pixels[index+width-1]+2*pixels[index+width]+pixels[index+width+1] -
    pixels[index-width-1]-2*pixels[index-width]-pixels[index-width+1];
  return Math.hypot(gx,gy);
}
function drawVision() {
  const width=180, height=90;
  visionCanvas.width=width;
  visionCanvas.height=height;
  const ctx=visionCanvas.getContext("2d");
  const output=ctx.createImageData(width,height);
  const pixels=surfacePixels(surface.value,width,height);
  for (let i=0;i<pixels.length;i++) {
    const x=i%width, y=Math.floor(i/width);
    const edge = x>0 && x<width-1 && y>0 && y<height-1 ? edgeStrength(pixels,i,width) : 0;
    const level=visionMode.value === "edge" ? Math.max(10,edge*.75) : pixels[i];
    output.data.set([level*.65,level*.9,level*1.08,255],i*4);
  }
  ctx.putImageData(output,0,0);
}
surface.addEventListener("change",drawVision);
visionMode.addEventListener("change",drawVision);

drawVision();
