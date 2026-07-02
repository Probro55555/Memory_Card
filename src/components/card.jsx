import './card.css'
import App from '../App';
import { shuffle } from '../App';




/*  let check_array = [];



function handle_click(event) {
    console.log(event.target);
    let check = false;

    for (let i=0; i< check_array.length; i++) {
        if (check_array[i] === event.target) {
            check = true;
            break;
        }
    }

    if (check === false) {
        
        console.log("success");
        check_array.push(event.target);
        
    }


  
    
} */


export const Card = ({name_char,img_src,list_array,shuffler}) => {
    //console.log("ba ba");
   //console.log(list_array);
  return (
    
    <div className='small_cards transition-transform duration-300 hover:-translate-y-2'  onClick={() =>shuffler(name_char)}>
      <img src= {img_src}></img>
      
    </div>
  )
}