// function Home(){
//     const name="HOME PAGE"
//     return <h1>Hello this is our {name}</h1>
// }
//Props
// export default Home
// function Home(props){
//     return <h1>Hello this is our {props.name}</h1>
// }
// export default Home
// import { useState } from "react";

// function Home(){
//      const[Count,setCount]=useState(0);
//      return(
//         <>
//         <h1>{Count}</h1>
//         <button onClick={()=>setCount(Count+1)}>CLICK HERE</button>
//         </> 
//      )
// }
//  export default Home

//use callback-> it memioze the function-> prevent   re-rendering
// import { useCallback, useState } from "react";
//   function users(){
//     const [count,setCount]=useState(0);

//     const handle=useCallback(()=>{
//        console.log("Button clicked")
//     },[])
//     return(
//       <div>
//         <h1>{count}</h1>
//         <button onClick={handle}>Click here</button>
//         <button onClick={()=>{setCount(count+1)}}>increase</button>
//       </div>
//     )
//   }
//   export default users










