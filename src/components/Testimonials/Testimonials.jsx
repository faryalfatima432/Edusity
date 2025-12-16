import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {
     const slider = useRef();
        let tx=0;
    const slideForward = () => {
       if(tx>-50){
        tx -=25;
       }
       slider.current.style.transform = `translateX(${tx}%)`
    }
     const slideBackward = () => {

        if(tx<0){
        tx +=25;
       }
       slider.current.style.transform = `translateX(${tx}%)`
    }

  return (
    <div className='container-fluid testimonials'> 
      <img src={next_icon} alt="" className='next-btn' 
      onClick={slideForward}/>
      <img src={back_icon} alt="" className='back-btn' onClick={slideBackward}/>
      <div className="slider">
        <ul className='d-flex ' ref={slider}>
            <li>
                <div className="slide shadow">
                    <div className="user-info">
                        <img src={user_1} alt="" />
                        <div>
                            <h3>Ariha</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>
                        Edusity has transformed the way I learn. The interactive courses and expert instructors have helped me achieve my goals faster than I ever thought possible.
                    </p>
                </div>
            </li>
             <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_2} alt="" />
                        <div>
                            <h3>Aliyar</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>
                        Edusity has transformed the way I learn. The interactive courses and expert instructors have helped me achieve my goals faster than I ever thought possible.
                    </p>
                </div>
            </li>
             <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_3} alt="" />
                        <div>
                            <h3>Binish</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>
                        Edusity has transformed the way I learn. The interactive courses and expert instructors have helped me achieve my goals faster than I ever thought possible.
                    </p>
                </div>
            </li>
             <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_4} alt="" />
                        <div>
                            <h3>John Doe</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>
                        Edusity has transformed the way I learn. The interactive courses and expert instructors have helped me achieve my goals faster than I ever thought possible.
                    </p>
                </div>
            </li>
        </ul>

      </div>
      

    </div>
  )
}

export default Testimonials
