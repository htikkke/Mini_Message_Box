import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ApiRequest from "../Services/ApiHelper";
import sendIcon from "../assets/send.svg";

// Soft warm pastel card styles for the community board vibe
const CARD_THEMES = [
  "bg-white/85 border-purple-200 text-purple-950",
  "bg-amber-50/90 border-amber-200 text-amber-950",
  "bg-rose-50/90 border-rose-200 text-rose-950",
  "bg-indigo-50/90 border-indigo-200 text-indigo-950",
  "bg-emerald-50/90 border-emerald-200 text-emerald-950",
];

export default function HomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = location.state?.user ?? null;
  // states for messages
  const [messages, setMessages] = useState([]);
  const [newMessage, setnewMessage] = useState("");
  // Loading,sending and error
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSendMessage = async (e) => {
    e.preventDefault();
    const trimmedMessage = newMessage.trim();
    if (!trimmedMessage) return;

    setSending(true);
    setError("");
    try {
      const data = await ApiRequest("/messages", {
        method: "POST",
        body: JSON.stringify({ content: trimmedMessage }),
      });

      const created = data?.messageData ?? data?.newMessage ?? data;
      if (created?.id) {
        setMessages((prev) => [created, ...prev]);
      }
      setnewMessage("");
    } catch (err) {
      setError(err?.message ?? "Failed to post your message!");
    } finally {
      setSending(false);
    }
  };

  // handle delete message
  const handleDeleteMessage = async (messageID) => {
    if (!messageID) {
      setError("Message not found!");
      return;
    }
    setError("");
    try {
      await ApiRequest(`/messages/${messageID}`, {
        method: "DELETE",
      });

      setMessages((prev) => prev.filter((msg) => msg.id !== messageID));
    } catch (err) {
      setError(err?.message ?? "Failed to delete your message!");
    }
  };

  // Handle to log out
  const handleLogOut = async () => {
    try {
      await ApiRequest("/auth/logout", { method: "POST" });
    } catch (err) {
      console.error(err.message);
    } finally {
      navigate("/login");
    }
  };

  // Fetch all messages
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const data = await ApiRequest("/messages");
        const list = Array.isArray(data) ? data : (data?.messages ?? []);
        setMessages(list);
      } catch (err) {
        if (err.status === 401) {
          navigate("/login");
          return;
        }
        setError(err?.message ?? "Could not load messages");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [navigate]);

  return (
    <main
      id="home-page-container"
      className="min-h-screen bg-linear-to-br from-purple-200 via-purple-300 to-indigo-200 flex flex-col"
    >
      {/* Top Header */}
      <header className="sticky top-0 z-10 bg-white/70 backdrop-blur-md border-b border-purple-200 px-6 py-3.5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-purple-950">
            Mini-Message-box
          </h1>
          <p className="text-xs text-purple-700">
            Leave warm note for everyone ✨
          </p>
        </div>
        <div className="flex items-center gap-3">
          {currentUser?.username && (
            <span className="text-sm font-medium text-purple-900 bg-purple-100 px-3 py-1 rounded-full">
              @{currentUser.username}
            </span>
          )}
          <button
            onClick={handleLogOut}
            type="button"
            className="text-xs font-semibold px-3.5 py-2 rounded-xl bg-purple-900 text-white hover:bg-purple-800 transition cursor-pointer"
          >
            Log Out
          </button>
        </div>
      </header>
      {/* Main-message-wall */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-5 pt-6 pb-28">
        {/* Error-banner */}
        {error && (
          <div
            role="alert"
            className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-300 text-red-700 text-sm font-medium"
          >
            {error}
          </div>
        )}
        {loading ? (
          <p className="text-center text-purple-900 font-medium mt-16">
            Loading warm messages...
          </p>
        ) : messages.length === 0 ? (
          <div className="text-center mt-16 bg-white/60 backdrop-blur-sm border border-purple-200 rounded-2xl p-8 max-w-md mx-auto">
            <p className="text-purple-950 font-semibold text-lg">
              No messages yet
            </p>
            <p className="text-sm text-purple-700 mt-1">
              Be the first to write something kind below!
            </p>
          </div>
        ) : (
          <div
            id="main-messages-container"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {messages.map((msg, index) => {
              const authorName =
                msg.author?.username ??
                msg.user?.username ??
                msg.username ??
                "Anonymous";

              const text =
                msg.content ?? msg.text ?? msg.message ?? "No message!";
              const theme = CARD_THEMES[index % CARD_THEMES.length];

              return (
                <article
                  key={msg.id ?? index}
                  className={`${theme} backdrop-blur-md border rounded-2xl p-4 shadow-md hover:-translate-y-0.5 hover:shadow-lg transition flex flex-col justify-between min-h-32`}
                >
                  <p className="text-sm leading-relaxed wrap-break-word">
                    {text}
                  </p>
                  <div className="mt-3 pt-2 border-t border-black/5 flex items-center justify-between text-xs opacity-75">
                    <span className="font-semibold">- {authorName}</span>
                    {/* User can only delete their own-message */}
                    {currentUser?.id &&
                      (msg.userId ?? msg.user?.id ?? msg.author?.id) ===
                        currentUser.id && (
                        <button
                          type="button"
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="text-xs font-medium text-rose-600/80 hover:text-rose-700 hover:bg-rose-100/80 bg-rose-100 px-2 py-1 rounded-lg transition cursor-pointer"
                        >
                          Delete
                        </button>
                      )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
      {/* Bottom floating Input */}
      <div className="fixed bottom-5 inset-x-0 px-4 z-20">
        <form
          onSubmit={handleSendMessage}
          className="max-w-2xl mx-auto flex items-center gap-2 bg-white/90 backdrop-blur-md border-2 border-purple-300 rounded-full px-5 py-2.5 shadow-xl focus-within:border-purple-600 transition"
        >
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setnewMessage(e.target.value)}
            placeholder="Enter your message..."
            disabled={sending}
            className="flex-1 bg-transparent text-purple-950 placeholder:text-purple-400 text-sm focus:outline-none"
          />
          <button
            type="submit"
            disabled={sending}
            aria-label="Send message"
            className="w-10 h-10 rounded-full bg-purple-700 hover:bg-purple-800 disabled:opacity-50 text-white flex items-center justify-center shadow-md transition cursor-pointer shrink-0"
          >
            <img src={sendIcon} className="w-4 h-4 translate-x-0.5" />
          </button>
        </form>
      </div>
    </main>
  );
}
