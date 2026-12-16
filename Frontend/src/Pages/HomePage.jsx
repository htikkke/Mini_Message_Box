import sendIcon from "../assets/send.svg";

export default function HomePage() {
  return (
    <main id="home-page-container">
      {/* Top Header */}
      <header>
        <div>
          <h1>Mini-Message-box</h1>
          <p>Leave warm note for everyone!</p>
        </div>
        <div>
          <span>Current Username</span>
          <button type="button">Log Out</button>
        </div>
      </header>
      {/* Main-message-wall */}
      <main></main>
      {/* Bottom floating Input */}
      <div>
        <form>
          <input type="text" placeholder="Enter your message..." />
          <button type="submit">
            <img src={sendIcon} />
          </button>
        </form>
      </div>
    </main>
  );
}
