const baseline = [101,97,104,99,103,100,105,98];
const feeds = {missing:[100,97,61,59],spike:[99,103,158,104],stable:[101,103,99,104]};
function median(values) {
  const sorted = [...values].sort((a,b) => a-b);
  const middle = Math.floor(sorted.length/2);
  return sorted.length%2 ? sorted[middle] : (sorted[middle-1]+sorted[middle])/2;
}
function anomalyScores(reference, samples) {
  const center = median(reference);
  const deviation = Math.max(1,median(reference.map(value => Math.abs(value-center))));
  return samples.map(value => .6745*(value-center)/deviation);
}
function showFeed() {
  const samples = feeds[document.getElementById("feed").value];
  const scores = anomalyScores(baseline,samples);
  const alerts = samples.flatMap((value,index) => Math.abs(scores[index])>3.5 ? [`batch ${index+1} (${value} records)`] : []);
  document.getElementById("bars").replaceChildren(...baseline.concat(samples).map((value,index) => {
    const bar = document.createElement("i");
    bar.style.height = `${value/1.7}%`;
    bar.classList.toggle("flag",Math.abs(scores[index-baseline.length])>3.5);
    return bar;
  }));
  document.getElementById("feed-result").textContent = alerts.length ? `Flagged ${alerts.join(" and ")} for review.` : "No batches exceeded the alert threshold.";
}
document.getElementById("feed").addEventListener("change",showFeed);
showFeed();
