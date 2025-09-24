
import { createContext, useState } from "react";
import main from "../config/gemini";

const Context = createContext();
export { Context };
const ContextProvider = (props) => {

    const [input, setInput] = useState("");
    const [recentPrompts, setRecentPrompts] = useState("");
    const [prevPrompts, setPrevPrompts] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState("");

    const delayPara = (index, nextWord) => {
        setTimeout(function () {
            setResultData(prev => prev + nextWord);
        },75*index);
    }

    const newChat = () => {
        setLoading(false);
        setShowResult(false);
    }

    const onSent = async (prompt) => {

        setResultData("");
        setLoading(true);
        setShowResult(true);
        let response;
        if (prompt !== undefined) {
            response = await main(prompt);
            setRecentPrompts(prompt);
        }
        else {
            setPrevPrompts((prev) => [...prev, input]);
            setRecentPrompts(input);
            response = await main(input);
        }
        let responseArray = response.split("**");
        let newResponse = "";
        for (let i = 0; i < responseArray.length; i++) {
            if (i % 2 !== 1 || i === 0) {
                newResponse += responseArray[i];
            } else {
                newResponse += `<b>${responseArray[i]}</b>`;
            }
        }
        let newResponse2 = newResponse.split("*").join("-");
        let newResponse3 = newResponse2.replace("undefined", "");
        let newResponseArray = newResponse3.split(" ");
        for (let i = 0; i < newResponseArray.length; i++) {
            const nextWord = newResponseArray[i] + " ";
            delayPara(i, nextWord);
        }
        setLoading(false);
        setInput("");
    };


    const contextValue = {
        onSent,
        setInput,
        input,
        recentPrompts,
        setRecentPrompts,
        prevPrompts,
        setPrevPrompts,
        showResult,
        loading,
        resultData,
        newChat
    };

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    );
};

export default ContextProvider;
