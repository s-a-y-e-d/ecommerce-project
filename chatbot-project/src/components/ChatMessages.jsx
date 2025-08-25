import { useEffect, useRef } from 'react';
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css'
function ChatMessages({chatMessages}){
  const chatMessagesRef = useRef();

  useEffect(() => {
    const containerElem = chatMessagesRef.current;
    console.log(containerElem)
    if (containerElem){
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);
  return(
    <div 
      className="messages-container"
      ref={chatMessagesRef}>
      {chatMessages.map((chatMessage)=>{
        return(
          <ChatMessage 
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  )
}
export default ChatMessages;