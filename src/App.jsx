import React, { useEffect, useState } from "react";

export default function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [likedQuotes, setLikedQuotes] = useState(() => {
    const saved = localStorage.getItem("likedQuotes");
    return saved ? JSON.parse(saved) : [];
  });
  const [search, setSearch] = useState("");

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "https://motivational-spark-api.vercel.app/api/quotes/random"
      );
      const data = await res.json();

      setQuote(data.quote);
      setAuthor(data.author);
    } catch (err) {
      console.error(err);
      setQuote("Failed to fetch quote.");
      setAuthor("");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  useEffect(() => {
    localStorage.setItem("likedQuotes", JSON.stringify(likedQuotes));
  }, [likedQuotes]);

  const toggleLike = () => {
    const exists = likedQuotes.find(q => q.quote === quote);
    if (exists) {
      setLikedQuotes(likedQuotes.filter(q => q.quote !== quote));
    } else {
      setLikedQuotes([...likedQuotes, { quote, author }]);
    }
  };

  const isLiked = likedQuotes.some(q => q.quote === quote);

  const filteredQuotes = likedQuotes.filter(q =>
    q.quote.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">🌞 Daily Motivation</h1>

      <div className="card">
        {loading ? (
          <div className="spinner"></div>
        ) : (
          <div className="fade">
            <p className="quote">"{quote}"</p>
            <p className="author">— {author}</p>
          </div>
        )}

        <div className="buttons">
          <button onClick={fetchQuote} disabled={loading}>
            New Quote
          </button>
          <button onClick={toggleLike} className={isLiked ? "liked" : ""}>
            {isLiked ? "❤️ Liked" : "🤍 Like"}
          </button>
        </div>
      </div>

      <div className="stats">
        <h2>{likedQuotes.length} Liked Quotes</h2>
      </div>

      <div className="liked-section">
        <input
          type="text"
          placeholder="Search liked quotes..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {filteredQuotes.length === 0 ? (
          <p className="empty">No liked quotes yet.</p>
        ) : (
          <ul>
            {filteredQuotes.map((q, index) => (
              <li key={index} className="liked-item">
                <p>"{q.quote}"</p>
                <span>— {q.author}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: 'Inter', sans-serif;
          background: linear-gradient(135deg, #1e1e2f, #3a3a5f);
          color: white;
        }

        .container {
          max-width: 850px;
          margin: auto;
          padding: 30px 20px;
          text-align: center;
        }

        .title {
          font-size: 2.5rem;
          margin-bottom: 25px;
          letter-spacing: 1px;
        }

        .card {
          backdrop-filter: blur(12px);
          background: rgba(255, 255, 255, 0.08);
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.3);
          margin-bottom: 25px;
          transition: transform 0.3s ease;
        }

        .card:hover {
          transform: translateY(-5px);
        }

        .quote {
          font-size: 1.6rem;
          margin-bottom: 15px;
          line-height: 1.5;
        }

        .author {
          opacity: 0.7;
          margin-bottom: 20px;
        }

        .buttons button {
          margin: 5px;
          padding: 10px 18px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-size: 0.95rem;
          font-weight: 500;
          transition: all 0.25s ease;
        }

        .buttons button:hover {
          transform: translateY(-2px) scale(1.05);
        }

        .buttons button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .buttons button:first-child {
          background: #4f8cff;
          color: white;
        }

        .liked {
          background: #ff4d6d;
          color: white;
        }

        .stats {
          margin-bottom: 20px;
          opacity: 0.8;
        }

        .liked-section {
          backdrop-filter: blur(12px);
          background: rgba(255, 255, 255, 0.08);
          padding: 20px;
          border-radius: 20px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        }

        input {
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          border: none;
          margin-bottom: 15px;
          outline: none;
        }

        ul {
          list-style: none;
          padding: 0;
        }

        .liked-item {
          background: rgba(255,255,255,0.1);
          padding: 12px;
          margin: 10px 0;
          border-radius: 12px;
          text-align: left;
          transition: transform 0.2s ease, background 0.2s ease;
        }

        .liked-item:hover {
          transform: scale(1.02);
          background: rgba(255,255,255,0.15);
        }

        .empty {
          opacity: 0.6;
        }

        /* Spinner */
        .spinner {
          border: 4px solid rgba(255,255,255,0.2);
          border-top: 4px solid white;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          margin: 20px auto;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Fade animation */
        .fade {
          animation: fadeIn 0.5s ease-in;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}