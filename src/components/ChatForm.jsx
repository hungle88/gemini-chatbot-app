import { useRef, useState } from 'react';

const ChatForm = ({ onSend, isResponding }) => {
  const inputRef = useRef();
  const [message, setMessage] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage || isResponding) return;
    setMessage('');
    onSend(userMessage);
  };

  return (
    <form className='chat-form' onSubmit={handleFormSubmit}>
      <input
        ref={inputRef}
        type='text'
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder={isResponding ? 'Penny is writing...' : 'Write a note'}
        className='message-input'
        autoComplete='off'
        disabled={isResponding}
        aria-label='Write a message'
      />
      <button
        type='submit'
        className='material-symbols-outlined'
        disabled={!message.trim() || isResponding}
        aria-label='Send message'
      >
        arrow_upward
      </button>
    </form>
  );
};

export default ChatForm;
