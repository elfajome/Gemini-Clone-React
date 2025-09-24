
import React from 'react'
import DOMPurify from "dompurify";
import './Main.css'
import { assets } from '../../assets/assets';
import { Context } from '../../context/Context';

const Main = () => {

    const { input, setInput, onSent, setRecentPrompts, recentPrompts, resultData, showResult, loading, setPrevPrompts } = React.useContext(Context);
    const showPrompt = (text) => {
        setInput(text);
        setRecentPrompts(text);
        setPrevPrompts((prev) => [...prev, text]);
        onSent(text);
    }

    return (
        <div className="main">
            <div className="nav">
                <p>Fego</p>
                <img src={assets.user_icon} alt="" />
            </div>
            <div className="main-container">
                {
                    (!showResult) ? <>
                        <div className="greet">
                            <p><span>Hello, Ibrahim</span></p>
                            <p>How Can I Help You Today? </p>
                        </div>
                        <div className="cards">
                            <div onClick={() => { showPrompt("Suggest beautiful places to see on an upcoming road trip") }} className="card">
                                <p>Suggest beautiful places to see on an upcoming road trip</p>
                                <img src={assets.compass_icon} alt="" />
                            </div>
                            <div onClick={() => { showPrompt("Briefly summarize this concept: urban planning") }} className="card">
                                <p>Briefly summarize this concept: urban planning</p>
                                <img src={assets.bulb_icon} alt="" />
                            </div>
                            <div onClick={() => { showPrompt("Brainstorm team bonding activities for our work retreat") }} className="card">
                                <p>Brainstorm team bonding activities for our work retreat</p>
                                <img src={assets.message_icon} alt="" />
                            </div>
                            <div onClick={() => { showPrompt("Tell me about React js and React native") }} className="card">
                                <p>Tell me about React js and React native</p>
                                <img src={assets.code_icon} alt="" />
                            </div>
                        </div>
                    </>
                        : <div className="result">
                            <div className="result-title">
                                <img src={assets.user_icon} alt="" />
                                <p>{recentPrompts}</p>
                            </div>
                            <div className="result-data">
                                <img src={assets.gemini_icon} alt="" />
                                {loading ?
                                    <div className='loading'>
                                        <hr />
                                        <hr />
                                        <hr />
                                    </div>
                                    :
                                    <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(resultData) }}></p>
                                }
                            </div>
                        </div>
                }
            </div>
            <div className="main-bottom">
                <div className="search-box">
                    <input onChange={(e) => { setInput(e.target.value) }} value={input} type="text" placeholder='Enter a Prompt Here' />
                    <div>
                        <img src={assets.gallery_icon} alt="" />
                        <img src={assets.mic_icon} alt="" />
                        {input && <button onClick={() => { onSent(); setInput("") }} disabled={loading}><img src={assets.send_icon} alt="" /></button>}
                    </div>
                </div>
                <p className="bottom-info">
                    Gemini may display inaccurate info, including about people, so double-check its responses. Your privacy and Gemini Apps
                </p>
            </div>
        </div>
    )
}
export default Main;