import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import './ChatInput.css'

function ChatInput({chatMessages, setChatMessages}){
  const [inputText, setInputText] = useState('');

  function sendInputText(event){
    setInputText(event.target.value);
  }

  async function sendMessage(){
    const newChatMessage = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID
      }
    ];
    setChatMessages(newChatMessage);
    setInputText('');
    const response = await Chatbot.getResponseAsync(inputText);

    setChatMessages([
      ...newChatMessage,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID
      }
    ]);
    
  }

  function usingKey(event){
    if(event.key === 'Enter'){
      sendMessage();
    }else if(event.key === 'Escape'){
      setInputText('');
    }

  }
  return (
    <div className="chat-input-container">
      <input 
        className="chat-input"
        placeholder="Send a message to Chatbot" 
        size="30"
        onChange={sendInputText}
        value={inputText}
        onKeyDown={usingKey}
      />
      <button className="send-btn" onClick={sendMessage}>Send</button>
    </div>
  );
}

export default ChatInput;