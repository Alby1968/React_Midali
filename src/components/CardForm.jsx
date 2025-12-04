import { useState } from 'react'
import { useDispatch } from 'react-redux';
import {add } from "../redux/citiesSlice";
 
function CardForm() {
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({    /* stato   del nostro form */
        name: '',
        description: '',
        imgUrl: '',
        isVisited: false
    });

    const handleInputChange = (event) => {
        const {name,value,type,checked} = event.target;
        const inputValue = type === 'checkbox' ? checked : value;  /* se è un checkbox prendi checked altrimenti value */
       
        setFormData({
              ...formData,  [name]: inputValue});  /* name è dinamico e prende il valore del name dell'input che sto modificando */
                                                  /* name è una proprietà di formData isVisited, description, imgUrl, name */
 };
    
    const handleSubmit = (event) => {
        event.preventDefault();   /* previene il comportamento di default del form che è quello di ricaricare la pagina */
        const city = {
            id: Math.floor(Math.random() * 1000),
            name: formData.name,
            description: formData.description,
            imgUrl: formData.imgUrl,
            isVisited: formData.isVisited
        };
        
        /* inserite in Lesson16 per pulire i campi dopo l'invio del form */
        setFormData({
            name: '',
            description: '',
            imgUrl: '',
            isVisited: false
              });  /* name è dinamico e prende il valore del name dell'input che sto modificando */
                                                  /* name è una proprietà di formData isVisited, description, imgUrl, name */
        // addCity(city);
        dispatch(add(city));
        
    }
    // const { count, setCount } = useContext(ProvaContext);
return (
    <>
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-200 mb-10 bg-zinc-200 p-5 rounded-lg">
    
    <div className="flex flex-col gap-3">
        <label>City name</label>
        <input type="text" placeholder="City name" className="p-2 border border-gray-300"
        name="name" 
        value={formData.name}
        onChange={handleInputChange} />  
    </div>
     <div className="flex flex-col gap-3"> 
        <label>Description</label>
        <textarea placeholder="Description" className="p-2 border border-gray-300" 
        name="description" 
        value={formData.description}
        onChange={handleInputChange}/>
    </div>
    <div className="flex flex-col gap-3">
        <label>City image</label>
        <input type="text" placeholder="City image" className="p-2 border border-gray-300" 
        name="imgUrl"
        value={formData.imgUrl}
        onChange={handleInputChange} />  
    </div> 
    <div className="flex flex-col gap-3">
        <label>City Visited?</label>
        <input type="checkbox" placeholder="City visited"  className="p-2 border border-gray-300"
        name="isVisited"
        checked={formData.isVisited} 
        onChange={handleInputChange}/>  
    </div>   
    <button type='submit' className="bg-zinc-950">Add card city</button>
    </form>
    </>
);
}

export default CardForm;