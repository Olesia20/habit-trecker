function Welcome({ language }) {
  return (
    <section className="welcome">
      <div>
        <span className="welcome-lable">
          {language === "ua" ? "ТВОЯ ОСОБИСТА РУТИНА" : "YOUR PERSONAL ROUTINE"}
        </span>
        <h1>
          {language === "ua"
            ? "Маленькі кроки. Великі зміни."
            : "Small steps. Big changes."}
        </h1>
        <p>
          {language === "ua"
            ? "Кожень день - це нова можливість стати ближче до себе."
            : "Every day is a new opportunity to become closer to yourself."}
        </p>
      </div>
    </section>
  );
}
export default Welcome;
