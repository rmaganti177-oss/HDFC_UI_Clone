import { useEffect, useState } from "react";
import './Search.css'

const SearchBar = () => {
  const fullText = "Search for Products, Services and More.";
  const [placeholder, setPlaceholder] = useState("");
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    let index = 0;
    let typingInterval;

    const startTyping = () => {
      setIsBlinking(false);
      typingInterval = setInterval(() => {
        setPlaceholder(fullText.slice(0, index + 1));
        index++;

        if (index === fullText.length) {
          clearInterval(typingInterval);

          // Blink for 3 seconds
          setIsBlinking(true);
          setTimeout(() => {
            index = 0;
            setPlaceholder("");
            startTyping();
          }, 3000);
        }
      }, 80); // typing speed
    };

    startTyping();

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <div className="hero-search">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder={placeholder}
        className={isBlinking ? "blink" : ""}
      />
      <button className="arrow-btn">➤</button>
    </div>
  );
};

export default SearchBar;
