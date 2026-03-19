import { motion } from "motion/react";

const links = [
  {
    id: 1,
    icon: "📜",
    label: "कहार समाज का इतिहास",
    href: "https://www.kaharsamaj.com/kahar-samaj-history/",
  },
  {
    id: 2,
    icon: "📂",
    label: "महत्वपूर्ण दस्तावेज़",
    href: "https://drive.google.com/drive/folders/1REOi3XpSwhDkiq_tV5Fk3O1r9CS0nhFm",
  },
  {
    id: 3,
    icon: "🎥",
    label: "Kahar Samaj Khargone YouTube",
    href: "https://m.youtube.com/@kaharsamajkhargone",
  },
  {
    id: 4,
    icon: "🎥",
    label: "Kahar Samaj Youth YouTube",
    href: "https://m.youtube.com/@kaharsamaj_youth",
  },
  {
    id: 5,
    icon: "👑",
    label: "अध्यक्ष श्री नरेंद्र वर्मा (Instagram)",
    href: "https://www.instagram.com/narendraverma_gvs",
  },
  {
    id: 6,
    icon: "📱",
    label: "Kahar Samaj Youth Nimad (Instagram)",
    href: "https://www.instagram.com/kaharsamaj_youth_nimad",
  },
];

export default function App() {
  return (
    <div
      className="min-h-screen flex flex-col items-center font-devanagari"
      style={{
        background: "radial-gradient(ellipse at top, #0d0d0d 0%, #050505 100%)",
        backgroundColor: "#080808",
      }}
    >
      <main className="flex-1 w-full flex flex-col items-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-[480px] flex flex-col items-center">
          {/* LOGO */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mb-7"
          >
            {/* Ambient glow behind logo */}
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                inset: "-30px",
                background:
                  "radial-gradient(circle, rgba(255,107,0,0.35) 0%, rgba(255,107,0,0.12) 50%, transparent 72%)",
                filter: "blur(20px)",
              }}
            />
            <img
              src="/assets/uploads/logo-neew-1.png"
              alt="मांझी कहार समाज, खरगोन"
              className="logo-ring relative z-10 rounded-full object-cover"
              style={{
                width: 160,
                height: 160,
                border: "3px solid rgba(255,140,0,0.7)",
                boxShadow:
                  "0 0 60px 20px rgba(255,107,0,0.45), 0 0 120px 40px rgba(255,107,0,0.2)",
              }}
            />
          </motion.div>

          {/* TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl sm:text-4xl font-black text-white text-center leading-tight mb-3"
            style={{
              fontFamily: "'Noto Sans Devanagari', sans-serif",
              textShadow:
                "0 0 20px rgba(255,120,0,0.6), 0 2px 8px rgba(0,0,0,0.8)",
            }}
          >
            मांझी कहार समाज, खरगोन
          </motion.h1>

          {/* SUBTITLE */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="text-sm sm:text-base font-semibold text-center mb-4"
            style={{
              color: "#FF8C00",
              letterSpacing: "0.03em",
              textShadow: "0 0 12px rgba(255,140,0,0.4)",
            }}
          >
            हमारी पहचान • हमारा इतिहास • हमारा समाज
          </motion.p>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.6 }}
            className="text-xs sm:text-sm text-center mb-10"
            style={{
              color: "rgba(255,255,255,0.7)",
              maxWidth: 380,
              lineHeight: 1.75,
            }}
          >
            यहाँ आपको समाज से जुड़े सभी कार्यक्रमों के वीडियो, महत्वपूर्ण दस्तावेज और जानकारी
            प्राप्त होगी।
          </motion.p>

          {/* LINK BUTTONS */}
          <div className="w-full flex flex-col gap-3" data-ocid="links.section">
            {links.map((link, i) => (
              <motion.a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid={`links.item.${i + 1}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                className="link-btn flex items-center gap-4 px-5 py-4 w-full text-left"
                style={{
                  borderRadius: 16,
                  background: "rgba(10,10,10,0.85)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  border: "1.5px solid rgba(255,140,0,0.5)",
                  boxShadow:
                    "0 0 12px rgba(255,107,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
                  textDecoration: "none",
                  cursor: "pointer",
                }}
              >
                <span
                  className="flex-shrink-0 flex items-center justify-center text-lg"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "50%",
                    background: "rgba(255,107,0,0.12)",
                    border: "1px solid rgba(255,140,0,0.4)",
                    boxShadow: "0 0 10px rgba(255,107,0,0.25)",
                  }}
                  aria-hidden="true"
                >
                  {link.icon}
                </span>
                <span
                  className="font-bold text-white leading-tight text-sm sm:text-base"
                  style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                >
                  {link.label}
                </span>
                <span
                  className="ml-auto flex-shrink-0 text-xs"
                  style={{ color: "rgba(255,140,0,0.6)" }}
                >
                  ›
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer
        data-ocid="footer.section"
        className="w-full py-8 px-4 text-center"
        style={{
          borderTop: "1px solid rgba(255,140,0,0.2)",
        }}
      >
        <p className="font-bold text-base mb-1" style={{ color: "#ffffff" }}>
          🚩 मांझी कहार समाज, खरगोन
        </p>
        <p
          className="font-bold text-base mb-4"
          style={{
            color: "#FF8C00",
            textShadow: "0 0 12px rgba(255,140,0,0.4)",
          }}
        >
          🚩 जय जल देव 🚩
        </p>
        <p
          className="text-xs sm:text-sm mb-4"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          Design by{" "}
          <a
            href="https://www.instagram.com/krish_verma_36"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="footer.link"
            style={{ color: "#FF8C00" }}
            className="hover:opacity-80 transition-opacity"
          >
            @krish_verma_36
          </a>{" "}
          | @kaharsamaj_youth_nimad
        </p>
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
          © {new Date().getFullYear()}. Built with ♥ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition-opacity"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
