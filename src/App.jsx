import { useEffect, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [showMoreReviews, setShowMoreReviews] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interest: '',
    message: '',
  });

  // FAQ данные
  const faqItems = [
    {
      q: 'С какого возраста можно заниматься робототехникой?',
      a: 'У нас есть группы с 6 лет (наборы без пайки и сложного кода), а также курсы для подростков и взрослых. Для малышей занятия проходят в игровой форме.',
    },
    {
      q: 'Вы доставляете по России?',
      a: 'Да, отправляем по всей России (СДЭК, Почта России, Boxberry). По Санкт-Петербургу — курьером в день заказа и самовывоз из шоурума.',
    },
    {
      q: 'Нужно ли уметь программировать для покупки конструктора?',
      a: 'Нет. Наборы «Старт» и «Умный дом» рассчитаны на новичков: в комплекте пошаговые инструкции и готовые примеры программ. Для сложных проектов поможем разобраться.',
    },
    {
      q: 'Какая гарантия на товары?',
      a: '24 месяца на всё оборудование. Гарантийный и постгарантийный ремонт выполняем в собственном сервисном центре в СПб.',
    },
    {
      q: 'Можно ли оплатить по безналу или в рассрочку?',
      a: 'Да. Принимаем карты, наличные, безналичный расчёт для организаций (счёт, закрывающие документы) и предоставляем рассрочку на 6 месяцев без процентов.',
    },
    {
      q: 'Где находится ваш шоурум?',
      a: 'Санкт-Петербург, ул. Робототехников, д. 12 (5 минут от метро «Технологический институт»). Работаем ежедневно с 10:00 до 20:00.',
    },
  ];

  // Отзывы: 6 основных + 6 дополнительных
  const reviewsMain = [
    { name: 'Анна Михайлова', role: 'мама ученика, СПб', stars: 5, text: 'Сын ходит на курс уже полгода. Преподаватели терпеливые, всё объясняют по-человечески. Собрал дома собственного робота-пылесоса!', color: 'linear-gradient(135deg,#00e5ff,#7c5cff)', initials: 'АМ' },
    { name: 'Дмитрий Ковалёв', role: 'инженер, покупатель', stars: 5, text: 'Заказывал контроллер и датчики для рабочего прототипа. Доставили в тот же день, помогли с настройкой по телефону. Отличный сервис.', color: 'linear-gradient(135deg,#00ffa3,#00e5ff)', initials: 'ДК' },
    { name: 'Елена Соколова', role: 'учитель информатики', stars: 5, text: 'Закупали наборы для школьного кружка. Подобрали комплекты под бюджет, дали методички. Дети в восторге, олимпиадные места есть!', color: 'linear-gradient(135deg,#ffd166,#ff7a59)', initials: 'ЕС' },
    { name: 'Игорь Петров', role: 'студент Политеха', stars: 4, text: 'Брал манипулятор для дипломного проекта. Сборка понятная, но хотелось бы больше примеров кода. В остальном — супер, помогли с отладкой.', color: 'linear-gradient(135deg,#7c5cff,#00e5ff)', initials: 'ИП' },
    { name: 'Мария Лебедева', role: 'мама двоих детей', stars: 5, text: 'Ходим всей семьёй на мастер-классы. Дочка 7 лет и сын 12 лет — каждому нашли занятие. Атмосфера дружелюбная, шоурум удобный.', color: 'linear-gradient(135deg,#00ffa3,#7c5cff)', initials: 'МЛ' },
    { name: 'Сергей Волков', role: 'предприниматель', stars: 5, text: 'Заказывал комплект для автоматизации склада. Ребята проконсультировали по совместимости и даже приехали на объект. Рекомендую.', color: 'linear-gradient(135deg,#ffd166,#00e5ff)', initials: 'СВ' },
  ];

  const reviewsExtra = [
    { name: 'Ольга Тихонова', role: 'мама ученика', stars: 5, text: 'Ребёнок перестал сидеть в телефоне — теперь паяет и программирует. Спасибо за терпение преподавателям!', color: 'linear-gradient(135deg,#00e5ff,#00ffa3)', initials: 'ОТ' },
    { name: 'Никита Громов', role: 'ученик курса', stars: 5, text: 'Курс по Arduino дал больше, чем полугодие в универе. Очень практично, много реальных задач.', color: 'linear-gradient(135deg,#7c5cff,#00ffa3)', initials: 'НГ' },
    { name: 'Татьяна Белова', role: 'клиент магазина', stars: 4, text: 'Приятный шоурум в центре, можно всё потрогать и проверить до покупки. Единственное — парковка рядом платная.', color: 'linear-gradient(135deg,#ff7a59,#00e5ff)', initials: 'ТБ' },
    { name: 'Артём Власов', role: 'папа', stars: 5, text: 'Собирали с дочкой набор «Умный дом» — провели два отличных вечера. Инструкция понятная, всё заработало с первого раза.', color: 'linear-gradient(135deg,#00ffa3,#ffd166)', initials: 'АВ' },
    { name: 'Ксения Нефёдова', role: 'дизайнер', stars: 5, text: 'Нужно было сделать интерактивную инсталляцию для выставки. Подобрали контроллер и датчики, помогли с кодом. Очень выручили!', color: 'linear-gradient(135deg,#00e5ff,#ff7a59)', initials: 'КН' },
    { name: 'Роман Морозов', role: 'любитель DIY', stars: 4, text: 'Хороший выбор комплектующих, цены адекватные. Иногда приходится ждать позицию под заказ, но всегда предупреждают заранее.', color: 'linear-gradient(135deg,#7c5cff,#ffd166)', initials: 'РМ' },
  ];

  const products = [
    { icon: '🤖', title: 'Робот-конструктор «Старт»', desc: 'Для детей 8+. 120 деталей, 6 готовых моделей, программирование через приложение.', price: '4 990 ₽' },
    { icon: '🧠', title: 'Контроллер RoboCore V3', desc: '32-битный микроконтроллер, Wi-Fi, 16 PWM-выходов. Подходит для проектов любой сложности.', price: '7 450 ₽' },
    { icon: '📡', title: 'Набор датчиков «Умный дом»', desc: '12 датчиков: температура, влажность, движение, освещённость. С кабелями и переходниками.', price: '3 290 ₽' },
    { icon: '🦾', title: 'Манипулятор «Атлант»', desc: '6-осевой робот-манипулятор с захватом. Собирается за вечер, управление с пульта или ПК.', price: '12 900 ₽' },
  ];

  // Инициализация карты Leaflet
  useEffect(() => {
    const map = L.map('map').setView([59.9339, 30.3061], 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);
    L.marker([59.9339, 30.3061])
      .addTo(map)
      .bindPopup('ROBO//SPB<br>ул. Робототехников, 12');
    return () => map.remove();
  }, []);

  // Анимация появления при скролле
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [showMoreReviews]);

  // Плавный скролл к форме с предзаполнением товара
  const scrollToForm = (productName) => {
    document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      setFormData((prev) => ({ ...prev, message: 'Интересует товар: ' + productName }));
      document.getElementById('name')?.focus();
    }, 500);
  };

  // Обработка формы
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSuccess(true);
    setFormData({ name: '', phone: '', interest: '', message: '' });
    setTimeout(() => setFormSuccess(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      {/* ===== HEADER ===== */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="logo" aria-label="ROBO//SPB">
            <span className="logo-mark">R</span>
            ROBO<span style={{ color: 'var(--neon)' }}>//</span>SPB
          </a>
          <nav className={`main-nav ${menuOpen ? 'open' : ''}`} id="mainNav">
            <a href="#about" onClick={() => setMenuOpen(false)}>О нас</a>
            <a href="#why" onClick={() => setMenuOpen(false)}>Почему мы</a>
            <a href="#products" onClick={() => setMenuOpen(false)}>Товары</a>
            <a href="#reviews" onClick={() => setMenuOpen(false)}>Отзывы</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <a href="#contacts" onClick={() => setMenuOpen(false)}>Контакты</a>
          </nav>
          <div className="header-cta">
            <a className="phone" href="tel:+78121234567">+7 (812) 123-45-67</a>
            <a href="#contacts" className="btn btn-primary">Оставить заявку</a>
            <button className="burger" aria-label="Меню" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
          </div>
        </div>
      </header>

      {/* ===== HERO / ABOUT ===== */}
      <section className="hero" id="about">
        <div className="container hero-grid">
          <div>
            <span className="kicker">Инженерная робототехника · СПб</span>
            <h1>Проектируем и собираем <span>роботов</span> в Петербурге</h1>
            <p className="lead">
              ROBO//SPB — магазин, мастерская и учебный центр. Продаём комплектующие для
              робототехники, проводим курсы и помогаем запускать проекты «под ключ» —
              от идеи до работающего прототипа.
            </p>
            <div className="hero-actions">
              <a href="#products" className="btn btn-primary">Каталог товаров</a>
              <a href="#contacts" className="btn btn-ghost">Консультация</a>
            </div>
            <div className="hero-stats">
              <div className="stat"><b>11 лет</b><span>в Санкт-Петербурге</span></div>
              <div className="stat"><b>4 800+</b><span>выпускников курсов</span></div>
              <div className="stat"><b>1 200+</b><span>товаров в наличии</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="scanline"></div>
            <div className="robot-emoji">🤖</div>
            <div className="badge-float one">⚡ Отправка в день заказа</div>
            <div className="badge-float two">🛡 Гарантия 24 мес.</div>
          </div>
        </div>
      </section>

      {/* ===== WHY US ===== */}
      <section id="why">
        <div className="container">
          <span className="kicker">Почему нас выбирают</span>
          <h2 className="section-title">6 причин работать с нами</h2>
          <p className="section-sub">Мы — инженеры, а не просто продавцы. Понимаем задачу и предлагаем работающее решение.</p>
          <div className="why-grid">
            {[
              { icon: '🎓', title: 'Собственная учебная база', desc: 'Преподаватели — практикующие инженеры. Курсы для детей 6+ и взрослых, очно в СПб и онлайн.' },
              { icon: '⚡', title: 'Товар в наличии', desc: 'Склад в Санкт-Петербурге: отправим в день заказа, самовывоз — через 2 часа после оформления.' },
              { icon: '🛡', title: 'Гарантия и сервис', desc: '24 месяца гарантии, бесплатная диагностика и ремонт контроллеров и плат расширения.' },
              { icon: '🧩', title: 'Подбор под задачу', desc: 'Собираем комплект под проект: бюджет, уровень подготовки и цель — учитываем всё.' },
              { icon: '👨‍👩‍👧', title: 'Поддержка 7 дней в неделю', desc: 'Консультации по телефону, в чате и в шоуруме. Отвечаем на вопросы даже после покупки.' },
              { icon: '🏆', title: 'Соревнования и проекты', desc: 'Готовим команды к турнирам, помогаем с проектами для школы и портфолио. 38 призовых мест за 2024 год.' },
            ].map((item, i) => (
              <div className="why-card reveal" key={i}>
                <div className="why-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS ===== */}
      <section id="products">
        <div className="container">
          <span className="kicker">Каталог</span>
          <h2 className="section-title">Доступные товары</h2>
          <p className="section-sub">Конструкторы, контроллеры, датчики и наборы для обучения. Всё в наличии на складе в СПб.</p>
          <div className="products-grid">
            {products.map((p, i) => (
              <article className="product reveal" key={i}>
                <div className="product-thumb">{p.icon}</div>
                <div className="product-body">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="product-price">{p.price}</div>
                  <div className="product-actions">
                    <button className="btn btn-primary" onClick={() => scrollToForm(p.title)}>Купить</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STEPS ===== */}
      <section>
        <div className="container">
          <span className="kicker">Процесс</span>
          <h2 className="section-title">4 шага от заявки до робота</h2>
          <p className="section-sub">Прозрачный процесс — вы всегда знаете, что происходит.</p>
          <div className="steps">
            {[
              { title: 'Заявка', desc: 'Оставляете форму или звоните — мы связываемся в течение 15 минут.' },
              { title: 'Подбор', desc: 'Уточняем задачу и подбираем комплект или курс под ваш уровень.' },
              { title: 'Оплата и доставка', desc: 'Самовывоз в СПб или отправка по России в день заказа.' },
              { title: 'Поддержка', desc: 'Помогаем с первой сборкой и запуском проекта. На связи 7 дней в неделю.' },
            ].map((s, i) => (
              <div className="step reveal" key={i}>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section id="reviews">
        <div className="container">
          <span className="kicker">Отзывы</span>
          <h2 className="section-title">Что о нас говорят</h2>
          <p className="section-sub">Реальные отзывы клиентов и учеников. Нажмите кнопку ниже, чтобы увидеть больше.</p>
          <div className="reviews-grid" id="reviewsGrid">
            {reviewsMain.map((r, i) => (
              <ReviewCard key={i} review={r} />
            ))}
            {showMoreReviews &&
              reviewsExtra.map((r, i) => <ReviewCard key={'extra-' + i} review={r} />)}
          </div>
          <div className="reviews-more">
            <button className="btn btn-ghost" onClick={() => setShowMoreReviews(!showMoreReviews)}>
              {showMoreReviews ? 'Скрыть отзывы' : 'Показать ещё отзывы'}
            </button>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section id="faq">
        <div className="container">
          <span className="kicker">FAQ</span>
          <h2 className="section-title">Часто задаваемые вопросы</h2>
          <p className="section-sub" style={{ marginLeft: 'auto', marginRight: 'auto', textAlign: 'center' }}>
            Не нашли ответ? Напишите нам — ответим в течение 15 минут.
          </p>
          <div className="faq-list">
            {faqItems.map((item, i) => (
              <div className={`faq-item ${openFaq === i ? 'open' : ''}`} key={i}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {item.q} <span className="plus">+</span>
                </button>
                <div
                  className="faq-a"
                  style={{ maxHeight: openFaq === i ? '300px' : '0px' }}
                >
                  <div className="faq-a-inner">{item.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACTS / FORM ===== */}
      <section id="contacts">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <span className="kicker">Контакты</span>
              <h2>Оставьте заявку — подберём решение под вашу задачу</h2>
              <p>Ответим в течение 15 минут в рабочее время. Бесплатно проконсультируем по выбору оборудования или курса.</p>
              <div className="cta-contacts">
                <div><span>Телефон</span><a href="tel:+78121234567">+7 (812) 123-45-67</a></div>
                <div><span>Почта</span><a href="mailto:hello@robotech.spb">hello@robotech.spb</a></div>
                <div><span>Адрес</span>СПб, ул. Робототехников, 12, шоурум</div>
                <div><span>Режим работы</span>Ежедневно 10:00–20:00</div>
              </div>
            </div>
            <form className="application" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="name">Ваше имя *</label>
                <input id="name" name="name" type="text" placeholder="Иван Иванов" required
                  value={formData.name} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="phone">Телефон *</label>
                <input id="phone" name="phone" type="tel" placeholder="+7 (___) ___-__-__" required
                  value={formData.phone} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="interest">Интересует</label>
                <select id="interest" name="interest" value={formData.interest} onChange={handleChange}>
                  <option value="">Выберите вариант</option>
                  <option>Покупка товара</option>
                  <option>Курс для ребёнка</option>
                  <option>Курс для взрослого</option>
                  <option>Проект «под ключ»</option>
                  <option>Другое</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">Комментарий</label>
                <textarea id="message" name="message" rows="3" placeholder="Кратко опишите задачу"
                  value={formData.message} onChange={handleChange}></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Отправить заявку</button>
              <div className="form-note">Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.</div>
              <div className={`form-success ${formSuccess ? 'show' : ''}`}>
                ✅ Спасибо! Заявка отправлена — мы свяжемся с вами в течение 15 минут.
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ===== MAP ===== */}
      <section>
        <div className="container">
          <span className="kicker">Как нас найти</span>
          <h2 className="section-title">Мы на карте</h2>
          <p className="section-sub">ул. Робототехников, 12 — 5 минут от метро «Технологический институт».</p>
          <div className="map-wrapper reveal">
            <div id="map" style={{ height: '420px', borderRadius: '16px', overflow: 'hidden' }}></div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo"><span className="logo-mark">R</span>ROBO<span style={{ color: 'var(--neon)' }}>//</span>SPB</div>
              <p>Магазин, мастерская и учебный центр робототехники в Санкт-Петербурге. Работаем с 2014 года.</p>
            </div>
            <div className="footer-col">
              <h4>Разделы</h4>
              <a href="#about">О нас</a>
              <a href="#why">Почему мы</a>
              <a href="#products">Товары</a>
              <a href="#reviews">Отзывы</a>
              <a href="#faq">FAQ</a>
            </div>
            <div className="footer-col">
              <h4>Услуги</h4>
              <a href="#">Курсы для детей</a>
              <a href="#">Курсы для взрослых</a>
              <a href="#">Проекты под ключ</a>
              <a href="#">Сервис и ремонт</a>
            </div>
            <div className="footer-col">
              <h4>Контакты</h4>
              <a href="tel:+78121234567">+7 (812) 123-45-67</a>
              <a href="mailto:hello@robotech.spb">hello@robotech.spb</a>
              <p>ул. Робототехников, 12</p>
              <p>Ежедневно 10:00–20:00</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2025 ROBO//SPB. Все права защищены.</span>
            <span>Политика конфиденциальности · Публичная оферта</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Компонент карточки отзыва
function ReviewCard({ review }) {
  return (
    <article className="review reveal visible">
      <div className="review-head">
        <div className="avatar" style={{ background: review.color }}>{review.initials}</div>
        <div>
          <div className="review-name">{review.name}</div>
          <div className="review-role">{review.role}</div>
        </div>
      </div>
      <div className="stars">{'★'.repeat(review.stars)}{'☆'.repeat(5 - review.stars)}</div>
      <p>{review.text}</p>
    </article>
  );
}

export default App;