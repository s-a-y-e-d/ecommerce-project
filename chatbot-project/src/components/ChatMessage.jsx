import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import './ChatMessage.css'

export function ChatMessage({message,sender}){
  return (
      <div className={sender === 'robot' ? 'robot-message-container' : 'user-message-container'} >
        {sender === 'robot' && (
          <img src={RobotProfileImage} width="45" />
        )}
        <div className="chat-message-text">
          {message}
          </div>
        {sender === 'user' && (
          <img src={UserProfileImage} width="45" />
        )}
        
      </div>
  );
}