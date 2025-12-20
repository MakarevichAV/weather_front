import {useState} from "react";
import {useDispatch} from "react-redux";
import {fetchWeatherInfo} from "../features/api/weatherAction.js";

const Form = () => {
    const [city, setCity] = useState('');
    const dispatch = useDispatch();
    const handleClickSubmit = e => {
        e.preventDefault();
        dispatch(fetchWeatherInfo(city))
        setCity('');
    }

    return (
        <form onSubmit={handleClickSubmit}>
            <input
                type={"text"}
                value={city}
                onChange={e => setCity(e.target.value)}
            />
            <button type={'submit'}>Get Weather</button>
        </form>
    )
}

export default Form;