import { data } from "autoprefixer";

function Filter({filterData, category, setCategory}) {

  function filterHandler(title){
    setCategory(title);
  }
  
  return (
    <div className="flex flex-col items-center justify-center gap-4 w-full mx-auto mt-2 sm:flex-row" >
        {filterData.map( (tab)=>{
            return (
                <button 
                onClick={()=>{filterHandler(tab.title)}} key={tab.id} 
                className={`px-2 py-1 bg-deepBlue rounded-md outline transition-all duration-300 ease-in-out ${category == tab.title ? "outline-white/60" : "outline-transparent"}`}>

                  {tab.title} 

                </button>
            )
        } )}
    </div>
  )
}

export default Filter;