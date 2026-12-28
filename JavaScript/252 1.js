const goal=2000;
let total=0;
let i=0;
let feed="";


function track(){
    total=total+Number(document.getElementById("enter").value);
    document.getElementById("ttl").innerText="Total calories consumed : "+total;

    i=i+1;

    if(total>=0 && total<=800){
        feed="You're off to a healthy start!";
        document.getElementById("feedback").innerText=""+feed;
    }
    else if(total>=801 && total<=1600){
        feed="Good progress, keep it balanced!";
        document.getElementById("feedback").innerText=""+feed;
    }
    else if(total>=1601 && total<=1999){
        feed="Almost at your limit!";
        document.getElementById("feedback").innerText=""+feed;
    }
    else if(total>=2000){
        feed="Goal reached! Stay mindful!";
        document.getElementById("feedback").innerText=""+feed;
    }
    if(i>10 && total<2000){
        document.getElementById("feedback").innerText="Be cautious of frequent snacking!";
    }
}