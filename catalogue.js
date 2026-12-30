(() => {
const controls=document.getElementById("catalog-controls");
if(!controls)return;
const search=document.getElementById("catalog-search"), phase=document.getElementById("catalog-phase"), items=[...document.querySelectorAll(".catalog-card")];
const count=document.getElementById("catalog-count"),empty=document.getElementById("catalog-empty");
function filter(){const terms=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let n=0;for(const item of items){item.hidden=!!((phase.value && phase.value!==item.dataset.phase)||!terms.every(t=>item.dataset.search.toLowerCase().includes(t)));if(!item.hidden)n++;}count.textContent=n+" of "+items.length+" proposed packages";empty.hidden=n!==0;}
controls.hidden=false;search.addEventListener("input",filter);phase.addEventListener("change",filter);document.getElementById("catalog-reset").addEventListener("click",()=>{search.value="";phase.value="";filter();search.focus();});filter();
})();