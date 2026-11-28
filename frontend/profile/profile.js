const token=localStorage.getItem('token');
    if(!token){
        alert("login first");
        window.location.href='../login/index.html';
       
    }
const profile=document.getElementById('get_profile');
profile.addEventListener('click',async ()=>{
    const token=localStorage.getItem('token');
    if(!token){
        alert("login first");
        window.location.href='../login/index.html';
        return;

    }
    const user_profile=await fetch("http://localhost:3000/profile",{
        method:"GET",
        headers:{
            "authorization": `Bearer ${token}`
        }
    })
    if(!user_profile.ok){
        alert("Access denied");
        return;
    }
    const data=await user_profile.json();
    if(data){
        const para=document.getElementById('username');
        para.innerHTML=`welcome ${data.username}`;
    }
})
const logout=document.getElementById('logout')
logout.addEventListener('click',()=>{
   localStorage.removeItem('token');
    alert('logout successful');
    window.location.href='../login/index.html';
});