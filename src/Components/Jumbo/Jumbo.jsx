import React from 'react'
import ceo from '../../assets/images/ceo.png'
import './Jumbo.css';
function Jumbo() {
    return (
        <div>
            <div class="row m-3 p-3 align-items-md-stretch">
                <div class="col-md-6">
                    <div class="m-4 p-2 jumbo bg-dark rounded-3">
                        <img src={ceo} width="600px" alt="" />
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="m-4 p-5 rounded-3">
                        <h1>CEO & CO-FOUNDER Ali Janjua</h1>
                        <p>Ali Janjua is the CO-FOUNDER & CEO of a modern-day Telemarketing company servicing high profile clients across the company’s 4 locations with a headcount of 800+ . </p>

                        <p>Ali is a highly sought after public speaker and influencer highlighting what
                            it’s like to be a CEO and public figure in today’s world. Ali shares his insight
                            with the world through @askalij answering questions and inspiring millions to
                            believe in themselves, It’s through his videos and daily messages.</p>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Jumbo
