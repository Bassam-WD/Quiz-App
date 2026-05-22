const cssClass = {
  margin: "30px auto 0 ",
  display: "block",
  width: "180px",
  fontFamily: "Roboto Condensed, sans-serif",
  fontSize: " 1.5rem",
  padding: "1rem 2rem",
  border: "none",
  borderRadius: "18px",
  background: "linear-gradient(180deg, #81f1fb 0%, #73d2f8 100%)",
  //   background: "#6cb7f5",
  cursor: "pointer",
  transition: "all 0.2s ease-in-out",
};

export default function ReadyStart({ setReadyStart }) {
  function hadelReady() {
    setReadyStart(true);
  }
  return (
    <div id="summary">
      <h2>Are You Ready..?</h2>
      <p style={{ textAlign: "center" }}>You Ready To Start The Quiz...?</p>
      <button onClick={hadelReady} style={cssClass}>
        .OK.
      </button>
    </div>
  );
}
