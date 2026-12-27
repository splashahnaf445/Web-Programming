let hr=0;
let ol=0;
let total=0;
let totalox=0;
let readings=[];
let i=0;
let avg=0;
let avgo=0;
let RiskScore=0;

function health(){
    readings.push(Number(document.getElementById("heart").value));
    readings.push(Number(document.getElementById("ox").value));
    i=i+1;

    total=total+Number(document.getElementById("heart").value);
    avg=total/i;

    totalox=totalox+Number(document.getElementById("ox").value);
    avgo=totalox/i;

    document.getElementById("hrshow").innerText="Average Heart Rate : "+avg;
    document.getElementById("oxshow").innerText="Average Oxygen Saturation : "+avgo;

    RiskScore = (100-Number(document.getElementById("ox").value))*2 + 
    Math.abs(((Number(document.getElementById("heart").value))-80))*0.5;

    document.getElementById("risk").innerText="Risk Score : "+RiskScore;

    if(RiskScore<=10){
        document.getElementById("feed").innerText="SAFE";
    }
    else if(RiskScore>10 && RiskScore<=20){
        document.getElementById("feed").innerText="WARNING";
    }
    else if(RiskScore>20){
        document.getElementById("feed").innerText="DANGER";
    }

}
