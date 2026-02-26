import Background from "./components/Background";
import { useState } from "react"

const App = () => {
    const [pop, setPop] = useState(false);
    function togglePopup(){
        setPop(!pop)
  };


  return (
    <>
    <Background pop={pop} toggle={togglePopup} />
    
    </>
  )
}

export default App
