import React from 'react'
import './Card.css'
import { Bookmark } from 'lucide-react';



const Card = (props) => {
    return (
        <div className='main'>
<div>
                <div className='top'>
                <img src={props.brandlogo}></img>
                <botton className='btn'>save<Bookmark size={12} /></botton>
            </div>

            <div className='center'>
                <h3>{props.companyName} <span>{props.datePosted}</span></h3>
                <h2>{props.post}</h2>
                <div className='tag'>
                    <h4>{props.tag1}</h4>
                    <h4>{props.tag2}</h4>
                </div>
            </div>
</div>



            <div className='bottom'>
                <div className='salary'>
                    <h3>{props.pay}</h3>
                    <p>{props.location}</p>
                </div>
                <button className='btn'>Apply Now</button>

            </div>
        </div>
    )
}

export default Card
