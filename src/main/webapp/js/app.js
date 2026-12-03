const menuBtn=document.getElementById("menuBtn");
const nav=document.getElementById("nav");
menuBtn.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("enquiry").addEventListener("submit",event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity()) return;
  const data=new FormData(form);
  const subject=encodeURIComponent("NSA course enquiry - "+data.get("course"));
  const body=encodeURIComponent("Name: "+data.get("name")+"\nEmail: "+data.get("email")+"\nCourse: "+data.get("course")+"\nMessage: "+data.get("message"));
  document.getElementById("status").textContent="Your email application will open with the enquiry prepared. This demo does not save data.";
  window.location.href="mailto:info@nextgenskillsacademy.example?subject="+subject+"&body="+body;
});
