function setupCanvas(canvas) {
  const {width,height} = canvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const context = canvas.getContext("2d");
  context.scale(scale, scale);
  return {width,height,context};
}

const metrics = {
  carbon: {base:426, trend:-5, variation:14, unit:"tCO₂e"},
  energy: {base:749, trend:3, variation:23, unit:"MWh"},
  waste: {base:2.4, trend:-.025, variation:.09, unit:"kg / bed-day"},
};
const region = document.getElementById("region");
const indicator = document.getElementById("indicator");
const forecastCanvas = document.getElementById("forecast");
function fitLine(values) {
  const center = (values.length - 1) / 2;
  const mean = values.reduce((total,y) => total + y,0) / values.length;
  const slope = values.reduce((total,y,i) => total + (i-center)*(y-mean),0) /
    values.reduce((total,_,i) => total + (i-center)**2,0);
  return index => Math.max(0, mean + slope * (index-center));
}

function drawForecast() {
  const {base,trend,variation,unit} = metrics[indicator.value];
  const group = Number(region.value);
  const history = Array.from({length:12}, (_, index) =>
    base * (1+group*.18) + trend * (1-group*.3) * index + variation*Math.sin(index*1.5 + group));
  const predict = fitLine(history);
  const future = [12,13,14].map(predict);
  const values = history.concat(future);
  const high = Math.max(...values);
  const low = Math.min(...values);
  const pad = (high-low)*.15;
  const {width,height,context:ctx} = setupCanvas(forecastCanvas);
  const x = i => 42 + i*(width-65)/14;
  const y = value => 13+(high+pad-value)*(height-47)/(high-low+2*pad);
  const formatter = new Intl.NumberFormat("en",{maximumFractionDigits: indicator.value === "waste" ? 2 : 0});
  ctx.font = "11px system-ui";
  ctx.fillStyle = "#4d5a72";
  for (let i=0;i<4;i++) {
    const value = low-pad + i*(high-low+2*pad)/3;
    const row = y(value);
    ctx.fillText(formatter.format(value),6,row+3);
    ctx.strokeStyle = "#e3e8f5";
    ctx.beginPath();ctx.moveTo(x(0),row);ctx.lineTo(x(14),row);ctx.stroke();
  }
  ctx.fillText("Month 1",x(0),height-9);
  ctx.fillText("Month 12",x(11)-26,height-9);
  ctx.fillText("15",x(14)-5,height-9);
  function plot(points, start, dashed) {
    ctx.beginPath();
    ctx.setLineDash(dashed ? [5,4] : []);
    ctx.strokeStyle = dashed ? "#7842bb" : "#253bca";
    ctx.lineWidth = 2.5;
    points.forEach((point,index) => index === 0 ? ctx.moveTo(x(start),y(point)) : ctx.lineTo(x(start+index),y(point)));
    ctx.stroke();
  }
  plot(history,0,false);
  plot([history.at(-1),...future],11,true);
  document.getElementById("forecast-result").textContent =
    `Latest sample: ${formatter.format(history.at(-1))} ${unit} · Month 15 forecast: ${formatter.format(future.at(-1))} ${unit}`;
}
region.addEventListener("change",drawForecast);
indicator.addEventListener("change",drawForecast);
new ResizeObserver(drawForecast).observe(forecastCanvas);
