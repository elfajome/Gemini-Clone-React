
import React from 'react'
import { useContext } from 'react';
import './Sidebar.css'
import { assets } from '../../assets/assets'
import { Context } from '../../context/Context';

const Sidebar = () => {

    const [extend, setExtend] = React.useState(false);
    const { prevPrompts, onSent, setRecentPrompts, newChat, setPrevPrompts } = useContext(Context);

    const clickMenu = () => {
        setExtend(!extend);
    }

    const loadPrompt = async (item) => {
        setRecentPrompts(item);
        await onSent(item);
    }

    return (
        <div className="sidebar">
            <div className="top">
                <img onClick={clickMenu} className='menu' src={assets.menu_icon} alt="" />
                <div onClick={() => newChat()} className="new_chat">
                    <img src={assets.plus_icon} alt="" />
                    {extend && <p>New Chat</p>}
                </div>
                {
                    extend && <div className="recent">
                        <p className="recent-title">Recent</p>
                        {prevPrompts.map((item, index) => {
                            return (
                                <div key={index} onClick={() => loadPrompt(item)} className="recent-entry">
                                    <img src={assets.message_icon} alt="" />
                                    <p>{item.slice(0, 20)} ... </p>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setPrevPrompts(prev => prev.filter((_, i) => i !== index));
                                            if (item === prevPrompts[prevPrompts.length - 1]) {
                                                newChat();
                                            }
                                        }}
                                    ><i class="fa-solid fa-xmark"></i></button>
                                </div>
                            )
                        })}
                    </div>
                }
            </div>
            <div className="bottom">
                <div className="bottom-item recent-entry">
                    <img src={assets.question_icon} alt="" />
                    {extend && <p>Help</p>}
                </div>
                <div className="bottom-item recent-entry">
                    <img src={assets.history_icon} alt="" />
                    {extend && <p>Activity</p>}
                </div>
                <div className="bottom-item recent-entry">
                    <img src={assets.setting_icon} alt="" />
                    {extend && <p>Settings</p>}
                </div>
            </div>
        </div>
    )

}
export default Sidebar;