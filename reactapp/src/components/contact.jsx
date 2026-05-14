//1-> conditonal redering
// if else
// function Contact(){
//     const isLogin= false;
//     if(isLogin){
//         return <h1>You are login</h1>
//     }else{
//         return <h1>Sorry you entered incorrect password</h1>
//     }
// }
// export default Contact;
//2-> using props
// function Contact(props){
//     if(props.isLogin){
//        return <h1>You are login</h1>
//     }else{
//         return <h1>Sorry you entered incorrect password</h1>
//     }
// }
// export default Contact

//3> TERNARY OPERATOR
// function Contact(){
//     const isLogin= true;
//     return (
//     <>
//     {isLogin ? <h1>You are login</h1> : <h1>TRY AGAIN</h1>}
//     </>
//     )
// }
// export default Contact;
//4-> state updation
// import React,{useState} from "react";
//  function Contact(){
//     const[login,setLogin]=useState(true); 
//     return(
//     <>
//      {login ? <h1>You are login</h1> : <h1>Not login</h1>}
//      <button onClick={()=>setLogin(false)}>
//         LOGOUT
//         </button>
//     </>
//     ) 
//  }
//  export default Contact




// import { useState,useEffect } from "react";

// function users(){
//     const[user,setUser]=useState(null);

//     useEffect(()=>{
//       fetch("https://jsonplaceholder.typicode.com/users/1")    
//       .then(res=>res.json())
//       .then(data=>setUser(data))
//     },[]);

//      return(
//          <>
//          <h1>USER DATA</h1>
//         {user ? <h1>{user.city}</h1> : <h1>Loading Data..</h1>}
//          </>
//      )
// }
// export default users

//peformance optimization hooks
// use memo-> it memioze/caches the values-> avoid re-rendering


// import { useMemo,useState } from "react";
// function users(){
//     const[count,setCount]=useState(0);

//     const calculation=(num)=>{
//       console.log("Calculating the value")
//       return num*2
//     };
//     const result = useMemo(()=>{
//       return calculation(count)
//     },[count])
    
//     return(
//       <div>
//         <h1>{result}</h1>
//         <button onClick={()=>{setCount(count +1)}}>increease the value</button>
//       </div>
//     )
// }
// export default users


// listing and mapping
// function users(){
//     const students=["ali","hassan","ahmad","sdfhdsuf"]
//    return(
//        <div>
//          {
//           students.map((name,index)=><p key={index}>{name}</p>)
//          }
//        </div>
//    )
// }
// export default users

// function button(){
//   const handleClick=()=>{
      //  alert("try again")
//        const name=prompt(" Enter your name");
//        console.log(name)
//       };
//   return(
//      <div>
//         <button onClick={handleClick}>Click here</button>
//      </div>
//   )
// }
// export default button


function users(){
  const students=["ALI","Hamza","Abeer","majid","hashirbdhfgds"]
  //INCLUDES
  const contian= studeMGF,DN,MFNGFNnts.filter((student)=>student.toUpperCase().includes("H"))
  //START WITH 
  const startWth=students.filter((student)=>student.toLowerCase().startsWith("h"))
  // end with
  const endwth=students.filter((student)=>student.toLowerCase().endsWith("d"))
  //greater than
  const great=students.filter((student)=>student.length>5)
  //exact matching
  const exact=students.filter((student)=>student.toUpperCase() === "ALI" )
  return(
    <div>
      <h2>includes</h2>
     {contian.map((student,index)=>(<p key={index}>{student}</p>))}
      <h2>start with methood</h2>
     {startWth.map((student,index)=>(<p key={index}>{student}</p>))}
     <h2>End with methood</h2>
     {endwth.map((student,index)=>(<p key={index}>{student}</p>))}
     <h2>GREATER THAN</h2>
     {great.map((student,index)=>(<p key={index}>{student}</p>))}
     <h2>Exact match</h2>
     {exact.map((student,index)=>(<p key={index}>{student}</p>))}
      <h2>TO UPPER CASE</h2>
      {students.map((student,index)=>(<p key={index}>{student.toUpperCase()}</p>))}
      <h2>TO LOWER CASE</h2>
      {students.map((student,index)=>(<p key={index}>{student.toLowerCase()}</p>))}
    </div>
  )
}
export default users