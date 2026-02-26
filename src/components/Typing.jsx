import React from 'react'
import { useEffect,useRef } from 'react'
import Typed from 'typed.js'

const Typing = () => {
    const ele = useRef(null);

    useEffect(() => {
        const typed = new Typed(ele.current,{
            strings : ["Full Stack Web Developer" , "Learner" , "Tech Enthusiast" , "Amateur Coder"],
            typeSpeed: 80,
            backSpeed : 70,
            loop: true
        });

        return () => {
            typed.destroy();
        }
    },[])

  return (
    <span ref={ele}></span>
  )
}

export default Typing