async function copyCard(){

 const status = document.getElementById("copyStatus");

 try{

  await navigator.clipboard.writeText("4449 9451 0345 8623");

  status.textContent = "kart nömrəsi kopyalandı.";

 }catch(e){

  status.textContent = "Kopyalama alınmadı.";

 }

}