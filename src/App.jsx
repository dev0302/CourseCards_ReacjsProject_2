import { useEffect, useState } from "react"
import Filter from "./components/Filter"
import { apiUrl, filterData } from "./data"
import Cards from "./components/Cards";
import Spinner from "./components/Spinner";


function App() {

  const[courses, setCourses] = useState(null);
  const[loading, setLoading] = useState(true);
  const[category, setCategory] = useState(filterData[0].title);
  

  // to fetch data from api always do in useEffect
  useEffect( ()=>{
    const fetchData = async() => {
      setLoading(true);
      try {
        
        const api = await fetch(apiUrl);
        const data = await api.json();
        // console.log(data);
        

        // now save data into a variable
        setCourses(data.data);
        
      } 
      catch (error) {
        console.error(error);
        
      }
      setLoading(false);
        
    }

    fetchData();
  },[] )



  return (

    <div className="h-[100vh] w-full">
      {/* Navbar */}
      <div className="w-full text-center py-2 bg-deepBlue font-bold text-xl">
        <h1>Top Courses</h1>
      </div>

      {/* filter data (tabs) */}
      <Filter filterData={filterData} category={category} setCategory={setCategory}></Filter>

      {
        loading ? <Spinner></Spinner> : 
      <Cards courses={courses} category={category}></Cards>
      }

    </div>
  )
}

export default App