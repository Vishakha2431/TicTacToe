// import React from 'react'
// import { useState } from 'react'
// import './App.css'

// import { useState } from "react"

// const colors=[
//   "red",
//   "blue",
//   "yellow",
//   "green",
//   "black",
//   "brown",
//   "grey",
//   "cyan",
//   "pink"
// ]

// function App() {
//   const [cells,setCells]= useState(Array(9).fill(""));
//   const [order,setOrder]=useState([])

//   function getRandomColor(colors){
//     const notincolors=colors.filter((item)=>!cells.includes(item))
//     if(notincolors.length===0){
//       console.log(notincolors.length)
//       return null;
//     }
//     console.log(notincolors.length)
//     return notincolors[Math.floor(Math.random()*notincolors.length)]
//   }

//   function clearcolor(order){
//     console.log("clearing")
//      for(let i=0;i<order.length;i++){
//       setTimeout(()=>{
//         setCells((prev)=>{
//   const index=order[i];
  
//        const newwcells=[...prev];
//        newwcells[index]=""

//        return  newwcells
//         })
//         setOrder((prev)=>prev.slice(1))
     
//       },1000*(i+1))
//      }
   
//   }

//   function handleColor(index){
   
//     if(cells[index]===""){
//    let random=getRandomColor(colors);
//       const newcells=[...cells];
//       newcells[index]=random;
//       setCells(newcells);
//       const newOrder = [...order, index];
//   setOrder(newOrder);
//   console.log(newOrder.length)
    
//  if(newOrder.length===9){
//       clearcolor(newOrder)
//     }
//   }


//   }
//   return (
//     <div className='container'>
//       <div className='grid'>
//         {cells.map((cell,index)=>{
//          return <div  key={index}
//          className='cell'
//          style={{backgroundColor:cell}}
//          onClick={()=>handleColor(index)}></div>
//         })}
//       </div>
      
//     </div>
//   )
// }

// export default App



// tic tac toe
import "./App.css"
import { useState } from "react"

function App(){
  const [cells,setCells]=useState(Array(9).fill(""));
  const [isXturn,setXturn]=useState(true);
  const [winner,setWinner]=useState(null);

  function checkWinner(arr){
   let pattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [2,4,6],
    [0,3,6],
    [1,4,7],
    [2,5,8] 
  ]

  for(let i=0;i<pattern.length;i++){
    let a=pattern[i][0];
    let b=pattern[i][1];
    let c=pattern[i][2];
    if(arr[a]!=='' && arr[a]===arr[b] && arr[b]===arr[c]){
      return arr[a];
    }

  }
  return null;
  }

  function handleTicTacToe(index){
    if(cells[index] !== "" || winner) return;

    const copy=[...cells];
    copy[index]=isXturn ? "X" : "O";
    setCells(copy);

    const winnerValue = checkWinner(copy);
    if(winnerValue){
      setWinner(winnerValue);
      return;
    }

    setXturn(!isXturn);
  }

  function resetGame(){
    setCells(Array(9).fill(""));
    setXturn(true);
    setWinner(null);
  }

  return (
    <div className="container">
      <div className="board-card">
        <h1>Tic Tac Toe</h1>
        <div className="status">
          {winner ? `${winner} wins!` : `Next player: ${isXturn ? "X" : "O"}`}
        </div>

        <div className="grid">
          {cells.map((item,index)=>{
            return (
              <button
                type="button"
                className={`cell ${item ? `played ${item}` : ""}`}
                key={index}
                onClick={()=>handleTicTacToe(index)}
              >
                {item}
              </button>
            )
          })}
        </div>

        <button className="reset" type="button" onClick={resetGame}>
          {winner ? "Play Again" : "Reset Board"}
        </button>
      </div>
    </div>
  )
}

export default App
