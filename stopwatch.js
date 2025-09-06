var hr=document.getElementById("hr");
var min=document.getElementById("min");
var sec=document.getElementById("sec");
var lap=document.getElementById("lap");
var start=document.getElementById("start");
var lapcount=document.getElementById("lapcount");
var laps=document.getElementById("laps");
var state=0;
var time;
start.addEventListener("click",()=>{
    if(state==0)
    {
        start.innerHTML="STOP";
        start.style.backgroundColor="red";
        start.style.color="black";
        time=setInterval(()=>{
            if(parseInt(sec.innerHTML)>60)
            {
                min.innerHTML=parseInt(min.innerHTML)+1;
                sec.innerHTML=0;
            }
            else if(parseInt(min.innerHTML)>60)
            {
                hr.innerHTML=parseInt(hr.innerHTML)+1;
                min.innerHTML=0;
                sec.innerHTML=0;
            }
            else
            {
                sec.innerHTML=parseInt(sec.innerHTML)+1;
            }
            
        },1000)
        state=1;
    }
    else if(state==1)
    {
        // start.style.backgroundColor="blue";
        lap.innerHTML="RESET";
        stateLap=1;
        state=0;
        clearInterval(time);
    }
})
var stateLap=0;
lap.addEventListener("click",()=>{
    lapcount.style.visibility="visible";
    if(stateLap==0)
    {
        // lap.innerHTML="RESTART";
        // lap.style.backgroundColor="red";
        // stateLap=1;
        let laps=document.createElement("div");
        laps.setAttribute("id","lp");
        laps.style.borderBottom="black";
        let t=hr.innerHTML+":"+min.innerHTML+":"+sec.innerHTML;
        laps.innerHTML=t;
        // clearInterval(time);
        lapcount.appendChild(laps);
        
    }
    else if(stateLap==1)
    {
        location.reload();
        stateLap=0;
    }
})
