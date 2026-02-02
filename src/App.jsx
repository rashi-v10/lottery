import './App.css'
import LudoBoard from './ludoBoard'
import TodoList from './TodoList'
import Lottery from './lottery'
import TicketNum from './TicketNum'
import {sum } from "./helper"
// import Ticket from './Ticket'

function App() {

  let winCondition = (ticket) => {
    //return ticket.every((num)=> num ===ticket[0]);
    return ticket[0] ===0;
  }

  return (
    <>
      {/* <LudoBoard/> */}
      {/* <TodoList/> */}
      {/* <Lottery/> */}
      {/* <TicketNum num={5}/>
      <TicketNum num={4}/>
      <TicketNum num={2}/> */}
      {/* < Ticket ticket={[0,1,2]} />
      < Ticket ticket={[0,1,2,5,6]} /> */}
      <Lottery n={3} winCondition={winCondition}/>
    </>
  )
}

export default App
