'use strict';
const loc = document.querySelector('.input-box');
const search = document.querySelector('button');
const img=document.querySelector('.weather');
const temp=document.querySelector('.temperature');
const desc=document.querySelector('.description');
const humd=document.querySelector('.humidity');
const wind = document.querySelector('.wind-speed');
const cont = document.querySelector('footer');
const bod = document.querySelector('.weather-body');
const und = document.querySelector('.undefine');
async function findweather(city){
    const key = `91f8526292512ecef3405cb929d1c9f3`;
   const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}`;
   try{
         let data1 = await fetch(url);
         let data2 = await data1.json();
         await changeimg(data2.weather[0].main);
            cont.style.display='flex';
            bod.style.display='flex';
            und.style.display='none';
          temp.innerHTML=Math.round(data2.main.temp-273.15)+" "+"°C";
          desc.innerHTML = data2.weather[0].description;
          humd.innerHTML = `${data2.main.humidity}%`;
          wind.innerHTML = `${data2.wind.speed}KM/H`;
          
   }catch(e){
    und.style.display='flex';
    cont.style.display='none';
    bod.style.display='none';
    console.log("error");
   }
  
}
async function changeimg(pic){
    switch(pic){
        case 'Clear':
            img.src='https://images.unsplash.com/photo-1616249807402-9dae436108cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MXxzZWFyY2h8M3x8Y2xlYXIlMjB3ZWF0aGVyfHwwfHx8fDE2Mjg5MzA4NTE&ixlib=rb-1.2.1&q=80&w=1080';
            break;
        case 'Clouds':
            img.src='https://jooinn.com/images/dark-cloudy-sky-49.jpg';
            break;
        case 'Rain':
            img.src='https://wallpapercave.com/wp/rFn8m0d.jpg';
            break;
        case 'Mist':
            img.src='https://wallup.net/wp-content/uploads/2016/03/10/304394-mist-forest-trees-nature.jpg';  
            break;  
    }
}
search.addEventListener('click',function(){
findweather(loc.value);
});