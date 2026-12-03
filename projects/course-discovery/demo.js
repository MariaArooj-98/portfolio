const courses = [
  ["Vision inspection with OpenCV",[1,.12,.07]],
  ["Multimodal search",[.65,.25,.72]],
  ["SQL analytics and experimentation",[.1,1,.15]],
  ["Forecasting for analytics",[.22,.94,.1]],
  ["Search and retrieval engineering",[.14,.35,1]],
  ["Practical language model evaluation",[.08,.26,.94]]
];
const goals = {vision:[1,.18,.12],analytics:[.07,1,.16],language:[.18,.22,1]};
const learningGoal = document.getElementById("learning-goal");
function cosine(a,b) {
  return a.reduce((sum,value,i)=>sum+value*b[i],0)/(Math.hypot(...a)*Math.hypot(...b));
}
function rankCourses(goal) {
  return courses.map(([name,vector])=>({name,score:cosine(vector,goal)}))
    .sort((a,b)=>b.score-a.score).slice(0,3);
}
function showRecommendations() {
  const ranked=rankCourses(goals[learningGoal.value]);
  document.getElementById("recommend-lanes").replaceChildren(...ranked.map(({score},i)=>{
    const bar=document.createElement("b");
    bar.style.width=`${score*94}%`;
    bar.style.opacity=1-i*.18;
    return bar;
  }));
  document.getElementById("recommend-results").replaceChildren(...ranked.map(({name})=>{
    const item=document.createElement("li");
    item.textContent=name;
    return item;
  }));
}
learningGoal.addEventListener("change",showRecommendations);
showRecommendations();
