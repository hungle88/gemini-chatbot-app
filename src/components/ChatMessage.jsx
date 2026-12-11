import ChatbotIcon from './ChatbotIcon';

const ChatMessage = ({ chat }) => {
  if (chat.hideInChat) return null;

  return (
    <div
      className={`message ${chat.role === 'model' ? 'bot' : 'user'}-message ${chat.isError ? 'error' : ''}`}
    >
      {chat.role === 'model' && <ChatbotIcon />}
      <p className={`message-text ${chat.text === 'Thinking...' ? 'thinking' : ''}`}>
        {chat.text}
        {chat.text === 'Thinking...' && <span aria-label='Thinking'>...</span>}
      </p>
    </div>
  );
};

export default ChatMessage;
