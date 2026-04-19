import React, { useEffect, useState } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [err, setErr] = useState(null);

  const [page, setPage] = useState(1);
  const perPage = 8;

  useEffect(() => {
    async function getPosts() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        if (response.status !== 200) {
          throw new Error("Something went wrong");
        }

        const data = await response.json();
        setPosts(data);
      } catch (e) {
        setErr(e.message);
      } finally {
        setIsLoading(false);
      }
    }

    getPosts();
  }, []);

  const start = (page - 1) * perPage;
  const end = start + perPage;
  const visiblePosts = posts.slice(start, end);

  const total = Math.ceil(posts.length / perPage);

  return (
    <div style={{ width: "500px", margin: "30px auto" }}>
      <h2>Posts List</h2>

      {isLoading && <p>Loading data...</p>}

      {err && <p style={{ color: "red" }}>{err}</p>}

      {!isLoading && !err && (
        <>
          {visiblePosts.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #ddd",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <h4>{p.title}</h4>
              <p>{p.body}</p>
            </div>
          ))}

          <div style={{ marginTop: "15px" }}>
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
            >
              Previous
            </button>

            <span style={{ margin: "0 10px" }}>
              {page} / {total}
            </span>

            <button
              onClick={() => setPage(page + 1)}
              disabled={page === total}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;