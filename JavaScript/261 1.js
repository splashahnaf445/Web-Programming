const goal=20;

let total=0;
let sessions=0;
let avg=0;

let subjects=[];
let feedback="";


function calc(){
    subjects.push(document.getElementById("subject").value);

    total = total + Number(document.getElementById("hours").value);

    sessions = sessions+1;

    avg=total/sessions;

    document.getElementById("total").innerText="Total : "+total+" hours";
    document.getElementById("avg").innerText="Average : "+avg+" hours";

    document.getElementById("sub").innerText="Subjects : "+subjects;

    if(0<=total && total<=5){
        feedback="Start studying regularly!";
        document.getElementById("feed").innerText=""+feedback;
    }
    else if(6<=total && total<=12){
        feedback="Good progress!";
        document.getElementById("feed").innerText=""+feedback;
    }
    else if(13<=total && total<=19){
        feedback="Almost ready!";
        document.getElementById("feed").innerText=""+feedback;
    }
    else if(total>=20){
        feedback="Weekly goal reached!";
        document.getElementById("feed").innerText=""+feedback;
    }
    if(sessions>7 && total<goal){
        feedback="Increaseyour study time!";
        document.getElementById("feed").innerText=""+feedback;
    }
}