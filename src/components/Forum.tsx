import { useState } from "react";
import type { CourseMessage } from "../data/mockData";
import "./Forum.css";

interface ForumProps {
  courseId: string;
  courseName: string;
}

let messageIdCounter = 1;

export default function Forum({ courseId, courseName }: ForumProps) {
  const [messages, setMessages] = useState<CourseMessage[]>([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  function handlePost(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    const msg: CourseMessage = {
      id: `${courseId}-${messageIdCounter++}`,
      author: name.trim(),
      text: text.trim(),
      timestamp: new Date().toLocaleString(),
    };

    setMessages((prev) => [msg, ...prev]);
    setText("");
  }

  return (
    <div className="forum">
      <h3>Course chat for {courseName}</h3>
      <p className="forum-subtitle">
        Ask questions, share tips, or warn people about soul-crusher problem
        sets.
      </p>

      <form onSubmit={handlePost} className="forum-form">
        <input
          className="forum-input forum-name-input"
          placeholder="Your name (or alias)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          className="forum-input forum-textarea"
          placeholder="Share something helpful about this class..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="forum-button" type="submit">
          Post to course chat
        </button>
      </form>

      <div className="forum-messages">
        {messages.length === 0 && (
          <div className="forum-empty">No messages yet — start the thread.</div>
        )}
        {messages.map((m) => (
          <div key={m.id} className="forum-message">
            <div className="forum-message-header">
              <span className="forum-author">{m.author}</span>
              <span className="forum-timestamp">{m.timestamp}</span>
            </div>
            <div className="forum-message-body">{m.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
