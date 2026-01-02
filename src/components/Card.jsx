import { FcLikePlaceholder, FcLike } from "react-icons/fc";
import { toast } from "react-toastify";

function Card({course, liked, setLiked}) {
    

    function likeHandler(){
   
        
        // agar pehle se liked hai then unliked krdo i.e. filter and pass again liked ones but dont include the once which is clicked now.
        if(liked.includes(course.id)){
            setLiked((prev) => prev.filter((cid) => cid !== course.id));
            toast.error("Like Removed");

        } else {
            // agar liked mei include nhi tha to then include it            
            setLiked( (prev)=> [...prev, course.id] );
            toast.success("Like Added");
        }
    }
    
  return (
    <div className="rounded-md w-[280px] overflow-hidden bg-slate-800">

        <div className="relative">

            <img src={course.image.url} alt="nf" />

            <button onClick={likeHandler} className="absolute text-2xl bottom-[-12px] right-[6px] bg-white rounded-full p-1">
               {liked.includes(course.id) ? <FcLike></FcLike> : <FcLikePlaceholder />}
            </button>

        </div>

        

        <div className="py-4 px-4 flex flex-col gap-2">
            <h2 className="font-bold text-lg w-10/12">{course.title}</h2>
            <p className="text-sm">{course.description.substring(0,160)}</p>
        </div>


    </div>
  )
}

export default Card