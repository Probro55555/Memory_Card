import { useEffect, useRef, useState } from 'react'
import axios from 'axios';
import { Card } from './components/card';
import music from "./assets/sonic.mp3";
import celebration from "./assets/celebration.mp3";

import './App.css'
import './components/card.css'

/* const Card = ({key,name_char,img_src}) => {
  return (
    <div>
      <img src= {img_src}></img>
      <h4>{name_char}</h4>
    </div>
  )
} */

    export const shuffle = (list_array) => {
    const shuffled_array = [...list_array];
    for (let i = shuffled_array.length -1 ; i > 0; i-- ) {
      let j = Math.floor(Math.random() * (i+1));
   
      [shuffled_array[i],shuffled_array[j]] = [shuffled_array[j],shuffled_array[i]];
    }
    return shuffled_array;

  }

 

  
  let current_array = [];

function App() {
  
  const[characters,setHP] = useState([]);
  const [loading,setLoading] = useState(false);
  const [check_array,setCheck] = useState([]);
  const [score,setScore] = useState(0);
  const [bestscore,setBest] = useState(0);
  const [try_again,setTry] = useState(false);
  const [lost_status,setStatus] = useState(false);
  const [win_status,setWin] = useState(false);
  const audio = useRef(new Audio(music));
  const celebratory = useRef(new Audio(celebration));

  
 // https://api.potterdb.com/v1/characters?filter[name_cont]=Weasley&page[size]=25
  
  useEffect(() => {

    const loadData = async () => {
      try {
        const response = await axios.get('https://api.potterdb.com/v1/characters?filter[name_cont]=Weasley');
        //console.log("Before: ",response);

        const before_array = response.data.data;

        const chara_images = before_array.filter(item => item.attributes.image != null && item.attributes.image != "");

        let shuffled_full = shuffle(chara_images);
        const final = shuffled_full.slice(0,10);
        setHP(final);
        setLoading(true);
        current_array = [...final];
       // console.log(current_array);
       // console.log(current_array[0].attributes.slug);
        //console.log("Success");
        //console.log(characters);
       
      
      }catch (err) {
        console.log("Error: ",err);
      }
    };
    loadData();


  },[lost_status]);

const update_try =() => {

  setStatus(false);
  audio.current.pause();
  
}

const update_win = () => {
  setWin(false);
  celebratory.current.pause();
}
  
 
 

  if (loading === true) {
    current_array = [...characters];
    
    const shuffler = (name_char) => {

      if (lost_status === true) {
        return;
      }
  
      const shuffled_array = [...characters];
    for (let i = shuffled_array.length -1 ; i > 0; i-- ) {
      let j = Math.floor(Math.random() * (i+1));
   
      [shuffled_array[i],shuffled_array[j]] = [shuffled_array[j],shuffled_array[i]];
    }
    setHP(shuffled_array);

   // console.log(event.target);

    if (check_array.includes(name_char)) {
      audio.current.currentTime = 0;
      audio.current.play();
      setCheck([]);

      

      if (score > bestscore) {
        setBest(score);
      }
      
      //setBest(score);
      setScore(0);
    
      setStatus(true);
      

    }
    else {
      const new_array = [name_char];
      setCheck(check_array.concat(new_array));
      setScore(score+1);

      if (score == 9) {
          celebratory.current.currentTime = 0;
      celebratory.current.play();
        setWin(true);
      }
    }
   



    }

  return (
    <div className='card_parent'>
      <div className="blah">
        <h1 className='text-2xl pt-6 font-extrabold text-black'>Memory Card</h1>
        <h2 className='text-xl text-black'>Using Harry Potter Characters</h2>
        <div className='flex flex-col text-xl text-amber-50'>
          <h3>Current Score: {score}</h3>
          <h3>Best Score: {bestscore}</h3>
        </div>
      </div>
      <div className='cards'> 
        
      {current_array.map((item) => (
        
        <Card key={item.id} name_char={item.attributes.slug} img_src={item.attributes.image} list_array={current_array} shuffler={shuffler}/>
      ))}
      
      </div>
      <div>
     {lost_status && (
  <div className="modal-overlay">
    <div className="modal-box">
      <h1>Game Over</h1>
      <p>You clicked that character already!</p>
      <button className="modal-btn" onClick={update_try}>Try Again</button>
    </div>
  </div>
)}
      </div>
      <div>
        {win_status && (
  <div className="modal-overlay">
    <div className="modal-box">
      <h1>You won</h1>
      
      <button className="modal-btn" onClick={update_win}>Play Again</button>
    </div>
  </div>
)}
      </div>
    </div>
)
  }
  


  
  
}

export default App
