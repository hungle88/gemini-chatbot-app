import { useRef } from 'react';

const ChatForm = ({ chatHistory, setChatHistory, generateBotResponse }) => {
  const inputRef = useRef();
  const handleFormSubmit = (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;
    inputRef.current.value = '';
    setChatHistory((history) => [
      ...history,
      { role: 'user', text: userMessage },
    ]);
    setTimeout(() => {
      setChatHistory((history) => [
        ...history,
        { role: 'model', text: 'Thinking...' },
      ]);
      generateBotResponse([
        ...chatHistory,
        { role: 'user', text: `Based on the details provided above, you are an AI assistant of the Le family, please address this query: ${userMessage}, ` },
      ]);
    }, 600);
  };
  return (
    <form action='#' className='chat-form' onSubmit={handleFormSubmit}>
      <input
        ref={inputRef}
        type='text'
        placeholder='Message ...'
        className='message-input'
        required
      />
      <button className='material-symbols-outlined'>keyboard_arrow_up</button>
    </form>
  );
};

export default ChatForm;
