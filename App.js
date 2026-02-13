import userEvent from '@testing-library/user-event';
import Nome from './components/Nome';
import { useState,useEffect } from 'react';

function App() {
  
  const [input,setInput] = useState ('');
  const [tarefa,setTarefa] = useState ([]);



useEffect(() => {

const tarefastorage = localStorage.getItem('@tarefa');

if(tarefastorage){

setTarefa(JSON.parse(tarefastorage))

}

},[])



useEffect(() => {

  localStorage.setItem('@tarefa',JSON.stringify(tarefa))

},[tarefa])




    function cadastro(e){
      e.preventDefault();
      
     setTarefa([...tarefa,input])
     setInput('')

    }


  return (

    <div className="App">
          <form onSubmit={cadastro}>

            <h1>anota tarefa</h1>
<br/>
          <label>nome da tarefa</label> 
          <input placeholder='digite uma tarefa' value={input} onChange={ (e) => setInput(e.target.value) }  /><br/>
          <br/>

<br/>
          <button type='submit'>registrar tarefa</button>
         </form>

         <br/> <br/>  

    <div>
     
     {tarefa.map(tarefa => (
        <li key={tarefa}>{tarefa}</li>

     )) }

    </div>




    </div>

  );
}

export default App;

