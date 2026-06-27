export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__content">
        <h1 className="hero__title">Свежеобжаренный кофе с доставкой</h1>
        <p className="hero__subtitle">
          Отбираем зерно по всему миру и обжариваем небольшими партиями.
          Зерно, молотый, капсулы и аксессуары — всё для идеальной чашки.
        </p>
        <a className="hero__cta" href="#catalog">
          Перейти в каталог
        </a>
      </div>
      <div className="hero__art" aria-hidden="true">
        ☕
      </div>
    </section>
  );
}
