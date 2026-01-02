import { useState } from "react";
import Card from "./Card";




function Cards({courses, category}) {

    const [liked, setLiked] = useState([]);

    // console.log(courses[category]);
    

    // since data we are getting is in key value pairs but map function can only be apply on array so we will explicitly make array using some creativity.

    // 1, first we will create a function that will do it (taking all req objects from whole this data of key value pairs)
    function getCourses(){

        if (category == "All") {

            // 2, also defining a variable to store these
            let allCourses = [];
            
            if(courses!=null){
                Object.values(courses).forEach( (category) => {
                category.forEach((course)=>{
                    allCourses.push(course);
                })
            });
            
            }

            return allCourses;
            
        } else {
            return courses[category];
        }     
        
    }


  return (
    <div className="flex flex-wrap justify-center gap-6 w-11/12 mt-10 max-w-[1000px] mx-auto">
        {
            getCourses().map( (course)=>{
                return(
                    <Card key={course.id} course={course} liked={liked} setLiked={setLiked}></Card>
                )
            } )
        }
    </div>
  )
}

export default Cards