const aka = +prompt("Birinchi raqamni");
alert("Iltimos operatorni tanlang");
const operator = +prompt("1) + \n 2)- \n 3)* \n 4) /")
const uka= +prompt("ikkinchi raqamni kiriting");

if(operator === 1){
    const result = aka + uka;
    alert(`Javob:${aka} + ${uka} = ${aka + uka}`)
    const newtag = document.createElement("h1");
    newtag.className = "w-[300px] h-[60px] mx-auto bg-blue-500 rounded-[15px] border-solid  text-white text-[30px] mt-[40px] pl-[10px]";
    newtag.textContent = `${aka} + ${uka} = ${aka + uka}`;
    document.body.append(newtag);
}
else if(operator === 2){
    const result = aka - uka;
    alert(`Javob:${aka} - ${uka} = ${aka - uka}`)
    const newtag = document.createElement("h2");
    newtag.className = "w-[300px] h-[60px] mx-auto bg-blue-500 rounded-[15px] border-solid  text-white text-[30px] mt-[40px] pl-[10px]";
    newtag.textContent = `${aka} - ${uka} = ${aka - uka}`;
    document.body.append(newtag);
}
if(operator === 3){
    const result = aka * uka;
    alert(`Javob:${aka} * ${uka} = ${aka * uka}`)
    const newtag = document.createElement("h2");
    newtag.className = "w-[300px] h-[60px] mx-auto bg-blue-500 rounded-[15px] border-solid  text-white text-[30px] mt-[40px] pl-[10px]";
    newtag.textContent = `${aka} * ${uka} = ${aka * uka}`;
    document.body.append(newtag);
}
if(operator === 4)
 if(uka ===0){
    alert("0 ga bo'lish mumkin emas")
 }else{
    const result = Math.round(aka / uka);
    alert(`Javob: ${aka} / ${uka} = ${aka / uka}`)
     const newtag = document.createElement("h2");
    newtag.className = "w-[300px] h-[60px] mx-auto bg-blue-500 rounded-[15px] border-solid  text-white text-[30px] mt-[40px] pl-[10px]";
    newtag.textContent = `${aka} / ${uka} = ${aka / uka}`;
    document.body.append(newtag);
 }

