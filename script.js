async function copyCard(){

 const status = document.getElementById("copyStatus");

 try{

  await navigator.clipboard.writeText("0000000000000000");

  status.textContent = "Nümunə nömrə kopyalandı.";

 }catch(e){

  status.textContent = "Kopyalama alınmadı.";

 }

}