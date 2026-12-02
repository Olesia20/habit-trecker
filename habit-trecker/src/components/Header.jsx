function Header({ language, onLanguageChange }) {
  const today = new Date();
  const formattedDate = new Intl.DateTimeFormat(
    language === "ua" ? "uk-UA" : "en-US",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  ).format(today);
  const capitalizedDate =
    formattedDate.charAt(0).toLocaleUpperCase() + formattedDate.slice(1);
  return (
    <header className="header">
      <div className="logo">
        HABIT<span>.</span>
      </div>
      <p className="header-date">{capitalizedDate}</p>
      <p className="header-subtitle">
        {language === "ua" ? "Твій день. Твій ритм." : "Your day. Your rhythm"}
      </p>
      <div className="language-switch">
        <button
          onClick={() => onLanguageChange("ua")}
          className={language === "ua" ? "active" : ""}
        >
          UA
        </button>
        <button
          onClick={() => onLanguageChange("en")}
          className={language === "en" ? "active" : ""}
        >
          EN
        </button>
      </div>
    </header>
  );
}
export default Header;
