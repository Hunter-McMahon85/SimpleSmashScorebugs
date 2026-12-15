import React from 'react'
import { Link, useNavigate } from "react-router-dom";
import Foot from "../Components/landing/footer";
import NavBar from "../Components/landing/navbar";
import BoardConfig from '../Components/MatchBoard/BoardConfig';
import '../css/Landing.css'

const Landing = () => {
    const navigate = useNavigate();

     const HandleSelection = () => {
        localStorage.setItem("BugTheme", "DB");
        navigate("/controller");
    }
    return (
        <>
            <div className="landcontain">
                <div className="title">
                    <h1>Welcome to Simple Smash Scorebugs</h1>
                </div>
                <NavBar></NavBar>
                <div className='content'>
                    <div className="instructions">
                        <div className='InstructionContent'>
                            <p className="landing-intro">
                                Simple Smash Scorebugs provides a simple, download-free overlay solution for your Super Smash Bros. Ultimate streams.
                                <br /><br />
                                To get started, check out our <Link to="/tutorials">tutorial pages</Link> or choose one of the utilities below.
                            </p>

                            <section className="utility-card scorebug-card">
                                <div className="utility-heading">
                                    <span className="utility-kicker">Stream overlay</span>
                                    <h3>Scorebug App</h3>
                                </div>
                                <p>Open the controller to customize player names, scores, characters, and match details.</p>
                                <button
                                    className="scorebug-app-button"
                                    type="button"
                                    onClick={HandleSelection}
                                >
                                    <span className="scorebug-app-button-label">
                                        <span>Scorebug App</span>
                                        <span className="scorebug-app-button-detail">Open the scorekeeping controller</span>
                                    </span>
                                    <span className="scorebug-app-button-arrow" aria-hidden="true">&rarr;</span>
                                </button>
                            </section>

                            <section className="utility-card ladderboard-card">
                                <div className="utility-heading">
                                    <span className="utility-kicker">In-Venue display</span>
                                    <h3>Ladderboard</h3>
                                </div>
                                <p>
                                    Help players know when and who they play. The Ladderboard works like an airport-departure board but for your event.
                                </p>
                                <BoardConfig></BoardConfig>
                            </section>

                        </div>
                    </div>
                </div>
                <Foot></Foot>
            </div>
        </>
    )
}

export default Landing
