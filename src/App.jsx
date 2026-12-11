import { useEffect, useRef, useState } from 'react';
import ChatbotIcon from './components/ChatbotIcon';
import ChatForm from './components/ChatForm';
import ChatMessage from './components/ChatMessage';
import { chatInfo } from './chatInfo';

function App() {
  const [chatHistory, setChatHistory] = useState([
    { id: 'system', hideInChat: true, role: 'model', text: chatInfo },
  ]);
  const [showChatbot, setShowChatbot] = useState(false);
  const [isResponding, setIsResponding] = useState(false);
  const chatBodyRef = useRef(null);

  const updateHistory = (text, isError = false) => {
    setChatHistory((prev) => [
      ...prev.filter((msg) => msg.text !== 'Thinking...'),
      { id: crypto.randomUUID(), role: 'model', text, isError },
    ]);
  };

  const generateBotResponse = async (history) => {
    const contents = [
      { role: 'model', parts: [{ text: chatInfo }] },
      ...history
      .filter((message) => !message.hideInChat && message.text !== 'Thinking...')
      .map(({ role, text }) => ({
        role,
        parts: [{ text }],
      })),
    ];

    const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents }),
    };

    try {
      const response = await fetch('/api/generate', requestOptions);
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error?.message || 'Penny could not reach the server.');
      }

      const apiResponseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!apiResponseText) {
        throw new Error('The API returned no response text.');
      }

      const formattedResponse = apiResponseText
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .trim();
      updateHistory(formattedResponse);
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : 'Something went wrong. Please try again.';
      updateHistory(message, true);
    } finally {
      setIsResponding(false);
    }
  };

  useEffect(() => {
    chatBodyRef.current?.scrollTo({
      top: chatBodyRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [chatHistory]);

  const handleSend = (message) => {
    if (isResponding) return;

    const userMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      text: message,
    };
    const thinkingMessage = {
      id: 'thinking',
      role: 'model',
      text: 'Thinking...',
    };
    const nextHistory = [...chatHistory, userMessage, thinkingMessage];

    setChatHistory(nextHistory);
    setIsResponding(true);
    generateBotResponse(nextHistory);
  };

  return (
    <main className={`app ${showChatbot ? 'show-chatbot' : ''}`}>
      <div className='page-glow page-glow-one' />
      <div className='page-glow page-glow-two' />

      <nav className='nav' aria-label='Main navigation'>
        <a className='brand' href='#top' aria-label='Penny home'>
          <span className='brand-mark'><ChatbotIcon /></span>
          <span>Penny</span>
        </a>
        <a className='nav-action' href='#demo'>Open notebook</a>
      </nav>

      <section className='hero' id='top'>
        <div className='hero-copy'>
          <p className='eyebrow'><span /> A small web experiment</p>
          <h1>Leave a thought.<br /><em>Get an answer.</em></h1>
          <p className='hero-description'>
            Penny is a conversational notebook for unfinished questions,
            awkward drafts, and ideas that need a second opinion.
          </p>
          <div className='hero-actions'>
            <button className='primary-button' onClick={() => setShowChatbot(true)}>
              Start a conversation
              <span className='material-symbols-outlined'>arrow_forward</span>
            </button>
            <a className='text-button' href='#demo'>Peek inside</a>
          </div>
        </div>

        <div className='demo-card' id='demo' aria-label='Chatbot preview'>
          <div className='demo-card-header'>
            <div className='demo-profile'>
              <span className='brand-mark small'><ChatbotIcon /></span>
              <div>
                <strong>Penny</strong>
                <span><i /> Desk is open</span>
              </div>
            </div>
            <button
              className='icon-button demo-expand'
              type='button'
              onClick={() => setShowChatbot(true)}
              aria-label='Open notebook'
            >
              <span className='material-symbols-outlined'>open_in_full</span>
            </button>
          </div>
          <div className='preview-body'>
            <div className='preview-message bot'>
              <span className='preview-avatar'><ChatbotIcon /></span>
              <p>I saved you a quiet corner. What is taking up space in your head?</p>
            </div>
            <button className='suggestion' onClick={() => { setShowChatbot(true); }}>
              Untangle a rough idea
              <span className='material-symbols-outlined'>arrow_outward</span>
            </button>
          </div>
        </div>
      </section>

      <button
        onClick={() => setShowChatbot((prev) => !prev)}
        id='chatbot-toggler'
        className='chatbot-toggler'
        type='button'
        aria-label={showChatbot ? 'Close chat' : 'Open chat'}
        aria-expanded={showChatbot}
      >
        <span className='material-symbols-outlined'>chat_bubble</span>
        <span className='material-symbols-outlined'>close</span>
      </button>

      <aside className='chatbot-popup' aria-label='Penny conversation' aria-hidden={!showChatbot}>
        <header className='chat-header'>
          <div className='header-info'>
            <span className='brand-mark header-mark'><ChatbotIcon /></span>
            <div>
              <h2 className='logo-text'>Penny</h2>
              <span className='status-text'><i /> Notebook 01</span>
            </div>
          </div>
          <button
            onClick={() => setShowChatbot(false)}
            className='icon-button'
            type='button'
            aria-label='Close chat'
          >
            <span className='material-symbols-outlined'>keyboard_arrow_down</span>
          </button>
        </header>

        <div ref={chatBodyRef} className='chat-body' role='log' aria-live='polite'>
          <div className='message bot-message welcome-message'>
            <ChatbotIcon />
            <p className='message-text'>
              Hello. What is on your mind?
            </p>
          </div>
          {chatHistory.map((chat) => (
            <ChatMessage key={chat.id} chat={chat} />
          ))}
        </div>

        <div className='chat-footer'>
          <ChatForm onSend={handleSend} isResponding={isResponding} />
        </div>
      </aside>
    </main>
  );
}

export default App;
