let btn=document.querySelector("button")
btn.addEventListener("click", async()=>{
    let input=document.querySelector("input").value;
    console.log(input);

    let weather=await checkWeather(input);
    showWeather(weather);
});
function showWeather(weather){
    
        let temp=document.querySelector(".temp");
        temp.innerText=Math.round(weather.main.temp)+"°C";
        let city=document.querySelector(".city");
        city.innerText=weather.name;
        let wind=document.querySelector(".wind");
        wind.innerText=weather.wind.speed+ " km/h";
        let humidity=document.querySelector(".humidity");
        humidity.innerText=weather.main.humidity+ "%";
        let card = document.querySelector(".card");
        let icon=document.querySelector(".weather-icon")
        let condition=weather.weather[0].main.toLowerCase();
        if(condition=="cloud")
        {
            icon.src="clouds.png";
            card.style.background = "linear-gradient(135deg,#757F9A,#D7DDE8)";



        }
        else if(condition=="clear")
        {
            icon.src="clear.png";
            card.style.background = "linear-gradient(135deg,#00c6ff,#0072ff)";

            
        }
        else if(condition=="drizzle")
        {
            icon.src="drizzle.png";
            card.style.background = "linear-gradient(135deg,#3a7bd5,#00d2ff)";
            
        }
        else if(condition=="mist")
        {
            icon.src="mist.png";
            card.style.background = "linear-gradient(135deg,#606c88,#3f4c6b)";
            
        }
        else if(condition=="rain")
        {
            icon.src="rain.png";
            card.style.background = "linear-gradient(135deg,#4e54c8,#8f94fb)";
            
        }
        else if(condition=="snow")
        {
            icon.src="snow.png";
            card.style.background = "linear-gradient(135deg,#83a4d4,#b6fbff)";
            
        }
        document.querySelector(".weather").style.display="block";
        
    
}
let key="7718696b13c4102c54a3696286a8b97b";
let url="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
async function checkWeather(city){
    try{
        let res=await axios.get(url+city+`&appid=${key}`);
        return res.data;
    }
    catch(e){
        console.log(e);
    }
}
