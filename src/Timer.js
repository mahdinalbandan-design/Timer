

import react,{Component} from "react";
import reactDom from "react-dom";
import './style.css'

var interval;

class Timer extends Component {

    constructor(){
      super();
      this.state={
        hour:0,
        minute:0,
        secound:0,
        isStart:false
      }
    }



    startInterval=()=>{
      if(this.state.isStart ==false){
       this.setState({
         isStart : true
       })
       interval =  setInterval(() => {
         this.setState ({
           secound : this.state.secound +1
         })
         if(this.state.secound == 60){
           this.setState({
             secound:0, 
             minute: this.setState.minute +1
           })
         }
         if(this.state.minute == 60){
           this.setState({
             minute:0, 
             hour: this.setState.hour +1
           })
         }
   
   
        }, 1000);
      }
   }
   
   stopInterval=()=>{
    this.setState({
      isStart : false
    })
    clearInterval(interval)
   }
   
   resetInterval=()=>{
     this.stopInterval();
     this.setState({
      hour:0,
      minute:0,
      secound:0
     })
   }
  
    render(){
     // console.log("render");
      let h =  this.state.hour;
      let  m   = this.state.minute ; 
      let  s =  this.state.secound;
      return(
       <>
       <h2 className="timer">
       {/* {this.state.hour +":" + this.state.minute + ":" + this.state.secound} */}
       {`${ h > 9 ? h : "0"+ h} : ${ m> 9 ? m :"0"+ m} : ${s > 9 ? s :"0"+ s}`}
       </h2>
       <div >
         <span  className="curv"  onClick={this.startInterval}> start </span>
         <span  className="curv"  onClick={this.stopInterval}> stop </span>
         <span  className="curv"  onClick={this.resetInterval}> reset </span>


       </div>
       </>
  


      )
    }
  }

  export default Timer;