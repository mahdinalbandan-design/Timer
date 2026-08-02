import logo from './logo.svg';
import './App.css';

import react, { Component } from "react";
import reactDom from "react-dom";

import Hello from './Hello';
import Timer from './Timer.js';
import './style.css'


var interval  ;
class App  extends Component  {
    constructor(){
      super();
     
    }



    render(){
      return(
        <div className='main'>
             <Hello/>
            <Timer/>
         
        </div>
      )
    }
 
}
 

export default App;
