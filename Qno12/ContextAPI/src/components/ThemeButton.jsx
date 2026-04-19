import { useApp } from "../context/AppContext";

export default function ThemeButton() {
  const { theme, toggleTheme } = useApp();

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Theme: {theme}</h3>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}