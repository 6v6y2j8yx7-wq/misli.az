async function copyCard(){

 const status = document.getElementById("copyStatus");

 try{

  await navigator.clipboard.writeText("4098 5844 7421 6825");

  status.textContent = "kart nömrəsi kopyalandı.";

 }catch(e){

  status.textContent = "Kopyalama alınmadı.";

 }

}