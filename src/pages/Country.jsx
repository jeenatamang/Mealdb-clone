import react from "react";
import axios from "axios";
import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";

const Country = () => {
    const[Text, setText] = useState([]);
    const[error, setError]= useState(null);
    const[Loading, setLoading]= useState(false);
    const nav= useNavigate();
    const fetchData = async () => {
        try {
            setLoading(true);
            const res= await axios.get("https://www.themealdb.com/api/json/v1/1/list.php?a=list");
            console.log(res);
            setText(res.data.meals);}
        catch(error){
            setError(error)
            console.error("Error fetching data:error");}
        finally {
            setLoading(false);
        }
};
    useEffect(() => {
        fetchData();
    },[]);
    if(error){
        return <div>error: (error.message)</div>;
    }
    if(Loading){
        return <div>Loading...</div>
    }
    console.log("data", Text);
    return(
        <div className="flex flex-wrap gap-6 p-6 justify-center">
            {Text.map((item,index) =>
            <div key={index} className="text-center" onClick={() => nav(`/country/${item.strArea}`)}>
                <h3 className="text-l m-2 text-center cursor-pointer">{item.strArea}</h3>
            </div>
            )}
        </div>
    );
};
export default Country;