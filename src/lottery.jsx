import {useState} from "react";
// import "./Lottery.css"
import { genTicket,sum} from "./helper";
import Ticket from "./Ticket";
import Button from "./Button"

// export default function Lottery(){
export default function Lottery({n=3,winCondition}){

    // let [ticket,setTicket] = useState(genTicket(3));
    let [ticket,setTicket] = useState(genTicket(n));
    // let isWinning = sum(ticket) === 15;
    //let isWinning = sum(ticket) === winningSum;
    let isWinning = winCondition(ticket)
    let buyTicket = () => {
        setTicket (genTicket(n));
    };

    return (
        <div>
            <h1>lottery game!</h1>
            <Ticket ticket={ticket}/>
            <Button action={buyTicket} />
            {/* <div className="ticket">
                <span>{ticket[0]}</span>
                <span>{ticket[1]}</span>
                <span>{ticket[2]}</span>
            </div> */}
            {/* <br /> */}
            {/* <button onClick={buyTicket}>buy new ticket</button> */}
            <h3>{isWinning && "congratulations, you won!"}</h3>
        </div>
    )
}