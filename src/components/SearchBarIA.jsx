/*
 * From Uiverse.io by Cobp - https://uiverse.io/Cobp/cowardly-goat-90
 * MIT License, Copyright (c) Cobp (Fabio Cobb)
 */
export default function SearchBarIA({ value, onChange }) {
  return (
    <div className="uiverse-ia-chat">
      <input
        type="checkbox"
        name="uiverse-ia-voice"
        id="uiverse-ia-voice"
        className="uiverse-ia-input-voice"
        style={{ display: "none" }}
      />
      <input
        type="text"
        name="uiverse-ia-text"
        id="uiverse-ia-text"
        placeholder="Search products..."
        className="uiverse-ia-input-text"
        required
        title=""
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <input
        type="checkbox"
        name="uiverse-ia-files"
        id="uiverse-ia-files"
        className="uiverse-ia-input-files"
        style={{ display: "none" }}
      />
      <div className="uiverse-ia-upload-files">
        <svg
          className="uiverse-ia-upload-file"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
        >
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="13" r="3" />
            <path d="M9.778 21h4.444c3.121 0 4.682 0 5.803-.735a4.4 4.4 0 0 0 1.226-1.204c.749-1.1.749-2.633.749-5.697s0-4.597-.749-5.697a4.4 4.4 0 0 0-1.226-1.204c-.72-.473-1.622-.642-3.003-.702c-.659 0-1.226-.49-1.355-1.125A2.064 2.064 0 0 0 13.634 3h-3.268c-.988 0-1.839.685-2.033 1.636c-.129.635-.696 1.125-1.355 1.125c-1.38.06-2.282.23-3.003.702A4.4 4.4 0 0 0 2.75 7.667C2 8.767 2 10.299 2 13.364s0 4.596.749 5.697c.324.476.74.885 1.226 1.204C5.096 21 6.657 21 9.778 21Z" />
          </g>
        </svg>
        <svg
          className="uiverse-ia-upload-file"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          >
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </g>
        </svg>
        <svg
          className="uiverse-ia-upload-file"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
        >
          <path
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"
          />
        </svg>
      </div>
      <label htmlFor="uiverse-ia-files" className="uiverse-ia-label-files">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
        >
          <path
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M5 12h14m-7-7v14"
          />
        </svg>
      </label>
      <label htmlFor="uiverse-ia-voice" className="uiverse-ia-label-voice">
        <svg
          className="uiverse-ia-icon-voice"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
        >
          <path
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
            d="M12 4v16m4-13v10M8 7v10m12-6v2M4 11v2"
          />
        </svg>
        <div className="uiverse-ia-ai">
          <div className="uiverse-ia-orb-container">
            <div className="uiverse-ia-c uiverse-ia-c4" />
            <div className="uiverse-ia-c uiverse-ia-c1" />
            <div className="uiverse-ia-c uiverse-ia-c2" />
            <div className="uiverse-ia-c uiverse-ia-c3" />
            <div className="uiverse-ia-rings" />
          </div>
          <div className="uiverse-ia-glass" />
        </div>
        <div className="uiverse-ia-text-voice">
          <p>Conversation Started</p>
          <p>Press to cancel the conversation</p>
        </div>
      </label>
      <label htmlFor="uiverse-ia-text" className="uiverse-ia-label-text">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
        >
          <path
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m5 12l7-7l7 7m-7 7V5"
          />
        </svg>
      </label>
    </div>
  );
}
