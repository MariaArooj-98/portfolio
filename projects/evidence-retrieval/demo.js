const passages = [
  ["Vendor review §2","Review vendor privacy controls, access permissions, and contract terms before granting access to internal data."],
  ["Waste reporting §4","Measure clinical waste separately from general waste. Normalize comparisons using occupied bed-days."],
  ["Data retention §1","Retain aggregate reports according to the retention schedule. Delete raw personal records when the approved period ends."],
  ["Emissions accounting §3","Convert electricity consumption to carbon emissions using a grid factor aligned with country and reporting year."],
  ["Board oversight §5","Assign a board committee to review sustainability risks, escalations, and unresolved audit findings."],
  ["Workforce safety §2","Track employee safety incidents and review corrective actions with facility leadership."],
];
const tokenize = text => text.toLowerCase().match(/[a-z0-9]+/g) || [];
const documents = passages.map(([,text]) => tokenize(text));
const averageLength = documents.reduce((sum,tokens) => sum+tokens.length,0)/documents.length;

function rankEvidence(query) {
  const terms = [...new Set(tokenize(query))];
  return documents.map((tokens,index) => {
    const score = terms.reduce((total,term) => {
      const tf = tokens.filter(token => token === term).length;
      const df = documents.filter(doc => doc.includes(term)).length;
      const idf = Math.log(1+(documents.length-df+.5)/(df+.5));
      return total + idf*(tf*2.2)/(tf+1.2*(.25+.75*tokens.length/averageLength));
    },0);
    return {index,score};
  }).filter(item => item.score>0).sort((a,b) => b.score-a.score).slice(0,2);
}
function showEvidence() {
  const matches = rankEvidence(document.getElementById("question").value);
  const lines = matches.length ? matches.map(({index}) => passages[index].join(" · ")) : ["No matching terms in the sample corpus."];
  document.getElementById("evidence-results").replaceChildren(...lines.map(line => {
    const item = document.createElement("li");
    item.textContent = line;
    return item;
  }));
}
document.getElementById("evidence").addEventListener("submit",event => {event.preventDefault();showEvidence();});
showEvidence();

