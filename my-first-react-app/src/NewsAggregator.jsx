// import { useState, useEffect } from "react";

// function NewsAggregator() {
//   const [articles, setArticles] = useState([]);

//   useEffect(() => {
//     async function fetchNews() {
//       // Changed the fetch URL to the local file path
//       const res = await fetch("/api/news.json");

//       // Check if the fetch was successful
//       if (!res.ok) {
//         console.error(`Error fetching local data: ${res.status} ${res.statusText}`);
//         return;
//       }

//       const data = await res.json();
      
//       // Assuming your local JSON file has the same structure (e.g., an 'articles' key)
//       // If your 'news.json' is just an array of articles, change 'data.articles' to 'data'
//       setArticles(data.articles || data); 
//     }
    
//     fetchNews();
//   }, []);

//   return (
//     <div>
//       <h2>Latest News</h2>
//       <ul>
//         {articles.map((article, index) => (
//           // Ensure your local JSON article objects have a 'title' property
//           <li key={index}>{article.title}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default NewsAggregator;

import { useState, useEffect } from "react";

function NewsAggregator() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    // Define the async function inside useEffect
    async function fetchNews() {
      // NOTE: Replace 'YOUR_API_KEY' with your actual News API key.
      // The date is also in the future (2025), which might return no results.
      // Consider changing '2025-09-24' to a past or current date.
      const apiKey = "YOUR_API_KEY"; // <-- REPLACE THIS
      const url = `https://newsdata.io/api/1/latest?apikey=pub_219e053f53e34961830bf079a7d02b8d&q=malaysia`;

      try {
        const res = await fetch(url);

        // Check for HTTP errors (e.g., 404, 500)
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        
        // Check for News API-specific errors (e.g., invalid API key)
        if (data.status === "error") {
            console.error("News API Error:", data.message);
            return;
        }

        // The data returned from the API usually has an 'articles' array
        setArticles(data.articles || []);
      } catch (error) {
        console.error("Failed to fetch news:", error);
      }
    }

    fetchNews();
    // Empty dependency array means this effect runs once after the initial render
  }, []);

  return (
    <div>
      <h2>Latest News</h2>
      {/* Add a check for articles to display a loading or no data message */}
      {articles.length === 0 ? (
          <p>Loading news or no articles found...</p>
      ) : (
          <ul>
              {articles.map((article, index) => (
                  // Use a combination of a unique ID (if available) or URL, falling back to index for the key
                  // News API articles usually have a 'url' property, which is a better key than 'index'
                  <li key={article.url || index}>
                      {/* Ensure your article objects have a 'title' property */}
                      <a href={article.url} target="_blank" rel="noopener noreferrer">
                          {article.title}
                      </a>
                  </li>
              ))}
          </ul>
      )}
    </div>
  );
}

export default NewsAggregator;