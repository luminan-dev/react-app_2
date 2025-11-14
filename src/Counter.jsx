import { useEffect, useState } from "react";
import { Button } from "./Button";

export const Counter = () => {
  let [count, setCount] = useState(0)

  useEffect(() => {
    console.log('salom');
  }, [count])

  const increment = () => {
    setCount(count++)
  }

//   const decrement = () => {
//     setCount(count--)
//   }

  
  return (
      <>
      <div className="flex items-center gap-4">


        {/* <Button text='-' click={setCount}/> */}
        <h3>{count}</h3>
        <Button text='+' click={increment}/>
      </div>
    </>
  );
};



//   const decrementFunc = () => {
    //     setCount(count++);
    //     console.log(count);
    //   }

    {/* <button
     onClick={decrementFunc}
     className="px-3 py-2 bg-teal-400 rounded-lg">+</button>
    <h3>{count}</h3>
    <button className="px-3 py-2 bg-teal-400 rounded-lg">-</button> */}