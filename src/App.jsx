import { useState, useEffect } from "react";

function App() {
  const [originalLink, setOriginalLink] = useState("");
  const [shortLink, setShortLink] = useState("");
  const [message, setMessage] = useState("");

  // التحقق إذا تم فتح رابط مختصر
  useEffect(() => {
    const hash = window.location.hash.substring(1); // الكود بعد #
    if (hash) {
      const storedLinks = JSON.parse(localStorage.getItem("shortLinks") || "{}");
      if (storedLinks[hash]) {
        window.location.href = storedLinks[hash]; // إعادة التوجيه للرابط الأصلي
      } else {
        alert("هذا الرابط المختصر غير موجود");
      }
    }
  }, []);

  const shortenLink = () => {
    if (!originalLink.trim()) {
      alert("رجاءً أدخل رابط!");
      return;
    }

    // توليد كود عشوائي
    const code = Math.random().toString(36).substring(2, 8);

    // تخزين الرابط الطويل في localStorage
    const storedLinks = JSON.parse(localStorage.getItem("shortLinks") || "{}");
    storedLinks[code] = originalLink;
    localStorage.setItem("shortLinks", JSON.stringify(storedLinks));

    // إنشاء الرابط المختصر
    const short = window.location.origin + "#" + code;
    setShortLink(short);
    setMessage("تم اختصار عنوان الرابط بنجاح. انقر على زر نسخ أو (Ctrl + C) لنسخه");

    setTimeout(() => setMessage(""), 3000);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shortLink)
      .then(() => alert("تم نسخ الرابط!"))
      .catch(() => alert("انسخ الرابط يدويًا"));
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      width: "100vw",
      backgroundColor: "#E0F7FF",
      margin: 0,
      padding: 0,
      boxSizing: "border-box"
    }}>
      <div style={{
        width: "90%",
        maxWidth: "400px",
        textAlign: "center",
        backgroundColor: "#fff",
        padding: "30px 25px",
        borderRadius: "15px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
      }}>
        <h1>موقع روابط مختصرة</h1>
        <input
          type="text"
          placeholder="أدخل الرابط هنا"
          value={originalLink}
          onChange={(e) => setOriginalLink(e.target.value)}
          style={{
            padding: "12px",
            margin: "8px 0",
            fontSize: "16px",
            width: "100%",
            borderRadius: "8px",
            border: "2px solid #ccc",
            boxSizing: "border-box"
          }}
        />
        <button
          onClick={shortenLink}
          style={{
            padding: "12px",
            margin: "10px 0",
            fontSize: "16px",
            width: "100%",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            backgroundColor: "#00BFFF",
            color: "#fff"
          }}
        >
          تقصير الرابط
        </button>

        {shortLink && (
          <div style={{ marginTop: "20px", wordWrap: "break-word" }}>
            <p>الرابط المختصر: <a href={shortLink} target="_blank">{shortLink}</a></p>
            <button
              onClick={copyLink}
              style={{
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                backgroundColor: "#00BFFF",
                color: "#fff",
                marginTop: "5px",
                width: "100%"
              }}
            >
              نسخ الرابط
            </button>
          </div>
        )}

        {message && <p style={{ color: "green", marginTop: "10px" }}>{message}</p>}
      </div>
    </div>
  );
}

export default App;
