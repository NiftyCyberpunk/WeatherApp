import { useState } from "react";
import { Sun, Moon, Cloud, CloudRain, CloudSnow, CloudLightning, CloudDrizzle, SunDim } from "lucide-react";

function Weather() {
    const [city, setCity] = useState("");
    const [error, setError] = useState(null);
    const [data, setData] = useState(null);

    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

    const getWeather = async () => {
        if (!city.trim()) {
            setError("Please enter your City...");
            setData(null);
            return;
        }

        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
            );
            const resData = await response.json();

            if (resData.cod != 200) {
                setError(resData.message);
                setData(null);
                return;
            }

            setData(resData);
            setError("");
        } catch (err) {
            console.error(err);
            setError("Network error. Please try again later.");
            setData(null);
        }
    };

    const getWeatherIcon = (iconCode) => {
        if (!iconCode) return null;

        switch (iconCode) {
            case "01d": return <Sun className="w-16 h-16 text-amber-500 animate-spin [animation-duration:20s]" />;
            case "01n": return <Moon className="w-16 h-16 text-indigo-400" />;
            case "02d": return <SunDim className="w-16 h-16 text-amber-400" />;
            case "02n": case "03d": case "03n": case "04d": case "04n": 
                return <Cloud className="w-16 h-16 text-slate-400" />;
            case "09d": case "09n": return <CloudDrizzle className="w-16 h-16 text-blue-400" />;
            case "10d": case "10n": return <CloudRain className="w-16 h-16 text-blue-500" />;
            case "11d": case "11n": return <CloudLightning className="w-16 h-16 text-yellow-500" />;
            case "13d": case "13n": return <CloudSnow className="w-16 h-16 text-sky-300" />;
            default: return <Cloud className="w-16 h-16 text-slate-400" />;
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-blue-100 to-indigo-200 flex flex-col items-center justify-center p-4 font-sans selection:bg-indigo-200">
            
            
            <div className="w-full max-w-md bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/20 transition-all duration-300">
                
                <h1 className="text-2xl font-bold text-slate-800 text-center mb-6 tracking-tight">
                    Check Weather
                </h1>

                
                <div className="flex flex-col sm:flex-row gap-2 mb-6">
                    <input 
                        type="text"
                        placeholder="Enter your city..."
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && getWeather()}
                        className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-700 placeholder:text-slate-400 transition-all"
                    />
                    <button 
                        onClick={getWeather}
                        className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-medium rounded-xl shadow-md shadow-indigo-200 hover:shadow-lg transition-all duration-150 whitespace-nowrap"
                    >
                        Search
                    </button>
                </div>

                
                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-sm font-medium text-red-600 capitalize text-center animate-pulse">
                        ⚠️ {error}
                    </div>
                )}

                
                {data ? (
                    <div className="text-center mt-4">
                        <h2 className="text-xl font-semibold text-slate-700">
                            {data?.name}, <span className="text-slate-400 text-sm font-normal">{data?.sys?.country}</span>
                        </h2>
                        
                        
                        <div className="my-6">
                            <span className="text-6xl font-extrabold text-slate-800 tracking-tighter">
                                {Math.round(data?.main?.temp)}
                            </span>
                            <span className="text-3xl font-light text-indigo-600 relative -top-6">°C</span>
                        </div>

                        
                        <div className="flex justify-center my-4">
                            {getWeatherIcon(data?.weather?.[0]?.icon)}
                        </div>

                        
                        <div className="inline-block px-3 py-1 bg-indigo-50 rounded-full text-xs font-semibold uppercase tracking-wider text-indigo-700 mb-6">
                            {data?.weather?.[0]?.main}
                        </div>

                       
                        <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
                            <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100">
                                <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">Humidity</p>
                                <p className="text-base font-bold text-slate-700 mt-0.5">{data?.main?.humidity}%</p>
                            </div>
                            <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100">
                                <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">Wind Speed</p>
                                <p className="text-base font-bold text-slate-700 mt-0.5">{data?.wind?.speed} m/s</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    
                    !error && (
                        <div className="text-center py-8 text-slate-400 text-sm">
                            Enter a location above to view realtime analytics.
                        </div>
                    )
                )}
            </div>
        </div>
    );
}

export default Weather;