import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Icon from "@/components/ui/icon";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-border z-50 shadow-sm">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon name="Zap" size={32} className="text-primary" />
              <span className="text-2xl font-bold text-primary">
                ЭлектроСервис
              </span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#about" className="text-foreground hover:text-primary transition">О компании</a>
              <a href="#advantages" className="text-foreground hover:text-primary transition">Преимущества</a>
              <a href="#services" className="text-foreground hover:text-primary transition">Услуги</a>
              <a href="#prices" className="text-foreground hover:text-primary transition">Цены</a>
              <a href="#portfolio" className="text-foreground hover:text-primary transition">Портфолио</a>
              <a href="#faq" className="text-foreground hover:text-primary transition">FAQ</a>
              <a href="#contacts" className="text-foreground hover:text-primary transition">Контакты</a>
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-white">
              <Icon name="Phone" size={20} className="mr-2" />
              Позвонить
            </Button>
          </div>
        </nav>
      </header>

      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-700/80 z-0"></div>
        <div className="absolute inset-0 z-0" style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.3
        }}></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
            Электромонтажные работы в Талдоме
            <span className="block mt-2">и Талдомском районе</span>
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto drop-shadow">
            Профессиональный монтаж электропроводки, установка электрооборудования и обслуживание электросетей. Работаем быстро, качественно и с гарантией.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Icon name="Phone" size={20} className="mr-2" />
              Заказать звонок
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Icon name="Calculator" size={20} className="mr-2" />
              Рассчитать стоимость
            </Button>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            О компании
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Надежный партнер в сфере электромонтажных работ
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Icon name="Award" size={32} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">Опыт работы более 10 лет</h3>
                    <p className="text-muted-foreground">
                      Наша команда имеет богатый опыт в выполнении электромонтажных работ любой сложности. Мы успешно реализовали более 500 проектов в Талдоме и Талдомском районе.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Icon name="ShieldCheck" size={32} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">Гарантия качества</h3>
                    <p className="text-muted-foreground">
                      Предоставляем официальную гарантию на все виды работ до 3 лет. Используем только сертифицированные материалы и оборудование от проверенных производителей.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Icon name="Users" size={32} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">Квалифицированные специалисты</h3>
                    <p className="text-muted-foreground">
                      Все наши электрики имеют необходимые допуски и регулярно проходят повышение квалификации. Мы соблюдаем все нормы безопасности и стандарты качества.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Icon name="Clock" size={32} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">Соблюдение сроков</h3>
                    <p className="text-muted-foreground">
                      Ценим ваше время и всегда выполняем работы точно в срок. Составляем детальный график работ и информируем вас о ходе выполнения на каждом этапе.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="advantages" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            Преимущества работы с нами
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Почему нас выбирают клиенты в Талдоме и Талдомском районе
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6 text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Icon name="Award" size={40} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Более 10 лет опыта</h3>
                <p className="text-muted-foreground">
                  Наша команда профессионалов выполняет электромонтажные работы с 2014 года. За это время мы реализовали более 500 проектов различной сложности.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6 text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Icon name="ShieldCheck" size={40} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Гарантия на работы</h3>
                <p className="text-muted-foreground">
                  Предоставляем официальную гарантию до 3 лет на все виды выполненных работ. Бесплатно устраняем любые дефекты в гарантийный период.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6 text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Icon name="FileText" size={40} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Договор</h3>
                <p className="text-muted-foreground">
                  Заключаем официальный договор с детальным описанием работ, сроков и стоимости. Все условия прозрачны и зафиксированы документально.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6 text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Icon name="Wrench" size={40} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Профессиональный инструмент</h3>
                <p className="text-muted-foreground">
                  Используем современное оборудование и качественный инструмент от ведущих производителей. Это гарантирует точность и качество работ.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6 text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Icon name="Truck" size={40} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Своя техника</h3>
                <p className="text-muted-foreground">
                  В нашем распоряжении собственный автопарк и специализированная техника. Быстро выезжаем на объект с необходимым оборудованием.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6 text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Icon name="Zap" size={40} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Оперативность</h3>
                <p className="text-muted-foreground">
                  Выезжаем на объект в течение 24 часов. Работаем без задержек и простоев. Аварийная бригада готова приехать в любое время суток.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 px-4 bg-blue-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            Наши услуги
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Полный спектр электромонтажных работ для частных домов, квартир и коммерческих объектов
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow border-2 hover:border-primary overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80" 
                  alt="Монтаж электропроводки"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-3 text-center text-foreground">Монтаж электропроводки</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Прокладка кабелей и проводов</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Замена старой проводки</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Монтаж скрытой и открытой проводки</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Установка распределительных коробок</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 hover:border-primary overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1565008576549-57569a49371d?w=600&q=80" 
                  alt="Установка освещения"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-3 text-center text-foreground">Установка освещения</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Монтаж люстр и светильников</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Установка точечного освещения</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Уличное освещение участка</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>LED-подсветка и декоративное освещение</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 hover:border-primary overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80" 
                  alt="Монтаж электрощитов"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-3 text-center text-foreground">Монтаж электрощитов</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Сборка и установка щитов</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Замена автоматов и УЗО</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Модернизация старых щитов</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Установка счетчиков электроэнергии</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 hover:border-primary overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80" 
                  alt="Установка розеток и выключателей"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-3 text-center text-foreground">Установка розеток и выключателей</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Монтаж розеток и выключателей</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Установка диммеров и датчиков</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Силовые розетки для техники</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>USB-розетки и умные выключатели</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 hover:border-primary overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80" 
                  alt="Подключение техники"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-3 text-center text-foreground">Подключение техники</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Подключение электроплит и духовок</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Установка кондиционеров</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Подключение бойлеров и водонагревателей</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Монтаж систем вентиляции</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 hover:border-primary overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80" 
                  alt="Аварийный ремонт"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-3 text-center text-foreground">Аварийный ремонт</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Устранение неисправностей 24/7</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Поиск обрыва проводки</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Ремонт короткого замыкания</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span>Восстановление электроснабжения</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="prices" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            Цены на услуги
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Прозрачное ценообразование без скрытых платежей
          </p>
          <div className="max-w-4xl mx-auto">
            <Card className="mb-6 border-2">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-bold text-lg mb-4 text-primary">Монтажные работы</h3>
                    <ul className="space-y-3">
                      <li className="flex justify-between items-center pb-2 border-b">
                        <span className="text-foreground">Установка розетки/выключателя</span>
                        <span className="font-semibold text-foreground">от 500 ₽</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b">
                        <span className="text-foreground">Монтаж люстры/светильника</span>
                        <span className="font-semibold text-foreground">от 800 ₽</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b">
                        <span className="text-foreground">Прокладка кабеля (1 м.п.)</span>
                        <span className="font-semibold text-foreground">от 200 ₽</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b">
                        <span className="text-foreground">Штробление стены (1 м.п.)</span>
                        <span className="font-semibold text-foreground">от 300 ₽</span>
                      </li>
                      <li className="flex justify-between items-center">
                        <span className="text-foreground">Монтаж распредкоробки</span>
                        <span className="font-semibold text-foreground">от 400 ₽</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-4 text-primary">Электрощиты и подключения</h3>
                    <ul className="space-y-3">
                      <li className="flex justify-between items-center pb-2 border-b">
                        <span className="text-foreground">Сборка электрощита</span>
                        <span className="font-semibold text-foreground">от 5 000 ₽</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b">
                        <span className="text-foreground">Замена автомата</span>
                        <span className="font-semibold text-foreground">от 600 ₽</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b">
                        <span className="text-foreground">Установка УЗО</span>
                        <span className="font-semibold text-foreground">от 800 ₽</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b">
                        <span className="text-foreground">Подключение электроплиты</span>
                        <span className="font-semibold text-foreground">от 2 500 ₽</span>
                      </li>
                      <li className="flex justify-between items-center">
                        <span className="text-foreground">Подключение бойлера</span>
                        <span className="font-semibold text-foreground">от 2 000 ₽</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary bg-blue-50">
              <CardContent className="pt-6">
                <div className="text-center">
                  <Icon name="Info" size={32} className="text-primary mx-auto mb-3" />
                  <h3 className="font-bold text-lg mb-2 text-foreground">Комплексные работы</h3>
                  <p className="text-muted-foreground mb-4">
                    При заказе полного электромонтажа в квартире или доме — скидка до 15%
                  </p>
                  <div className="grid md:grid-cols-3 gap-4 text-left">
                    <div className="bg-white p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-1">Однокомнатная квартира</p>
                      <p className="text-2xl font-bold text-primary">от 25 000 ₽</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-1">Двухкомнатная квартира</p>
                      <p className="text-2xl font-bold text-primary">от 40 000 ₽</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <p className="font-semibold text-foreground mb-1">Частный дом</p>
                      <p className="text-2xl font-bold text-primary">от 80 000 ₽</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="mt-6 text-center">
              <p className="text-muted-foreground mb-4">
                * Окончательная стоимость определяется после выезда специалиста на объект
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                <Icon name="Calculator" size={20} className="mr-2" />
                Получить точный расчет
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="py-20 px-4 bg-blue-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            Портфолио наших работ
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Реализованные проекты в Талдоме и Талдомском районе
          </p>
          <div className="grid md:grid-cols-4 gap-4 max-w-7xl mx-auto">
            <div className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-colors cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&q=80" 
                alt="Электрощит в частном доме"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Электрощит в частном доме</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-colors cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=80" 
                alt="Монтаж проводки"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Монтаж проводки</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-colors cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&q=80" 
                alt="Установка розеток"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Установка розеток</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-colors cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1565008576549-57569a49371d?w=400&q=80" 
                alt="Освещение квартиры"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Освещение квартиры</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-colors cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&q=80" 
                alt="Прокладка кабелей"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Прокладка кабелей</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-colors cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80" 
                alt="Ремонт электрики"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Ремонт электрики</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-colors cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&q=80" 
                alt="Подключение техники"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Подключение техники</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-colors cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1621905252472-e06f6857d1ea?w=400&q=80" 
                alt="Уличное освещение"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Уличное освещение</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <Card className="inline-block border-2 hover:border-primary transition-colors">\n              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <Icon name="Camera" size={48} className="text-primary" />
                  <div className="text-left">
                    <h3 className="font-bold text-lg text-foreground mb-1">Более 500 реализованных проектов</h3>
                    <p className="text-muted-foreground">Фотографируем каждый этап работ для вашего спокойствия</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            Часто задаваемые вопросы
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Ответы на популярные вопросы о наших услугах
          </p>
          <div className="space-y-4">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <h3 className="text-lg font-bold mb-2 text-foreground flex items-center gap-2">
                  <Icon name="HelpCircle" size={20} className="text-primary" />
                  Сколько времени занимает электромонтаж квартиры?
                </h3>
                <p className="text-muted-foreground pl-7">
                  Сроки зависят от площади и объема работ. В среднем электромонтаж однокомнатной квартиры занимает 3-5 дней, двухкомнатной — 5-7 дней, трехкомнатной — 7-10 дней. Точные сроки определяются после осмотра объекта.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <h3 className="text-lg font-bold mb-2 text-foreground flex items-center gap-2">
                  <Icon name="HelpCircle" size={20} className="text-primary" />
                  Какие гарантии вы предоставляете?
                </h3>
                <p className="text-muted-foreground pl-7">
                  Мы предоставляем официальную гарантию на все виды работ от 1 до 3 лет в зависимости от типа работ. На материалы действует гарантия производителя. Все гарантийные обязательства прописываются в договоре.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <h3 className="text-lg font-bold mb-2 text-foreground flex items-center gap-2">
                  <Icon name="HelpCircle" size={20} className="text-primary" />
                  Нужно ли мне покупать материалы самостоятельно?
                </h3>
                <p className="text-muted-foreground pl-7">
                  Необязательно. Мы можем закупить все необходимые материалы самостоятельно по оптовым ценам с гарантией качества. Также вы можете приобрести материалы сами — мы составим подробную спецификацию с наименованиями и количеством.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <h3 className="text-lg font-bold mb-2 text-foreground flex items-center gap-2">
                  <Icon name="HelpCircle" size={20} className="text-primary" />
                  Выезжаете ли вы за пределы Талдома?
                </h3>
                <p className="text-muted-foreground pl-7">
                  Да, мы работаем по всему Талдомскому району и ближайшим населенным пунктам. Выезд мастера для осмотра и составления сметы бесплатный в радиусе 20 км от Талдома.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <h3 className="text-lg font-bold mb-2 text-foreground flex items-center gap-2">
                  <Icon name="HelpCircle" size={20} className="text-primary" />
                  Можно ли вызвать электрика в выходные или ночью?
                </h3>
                <p className="text-muted-foreground pl-7">
                  Да, наша аварийная служба работает 24/7. При аварийных ситуациях выезжаем в любое время. Плановые работы выполняем в будние дни с 9:00 до 18:00, в субботу с 10:00 до 16:00. Работа в выходные и ночное время оплачивается по повышенному тарифу.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <h3 className="text-lg font-bold mb-2 text-foreground flex items-center gap-2">
                  <Icon name="HelpCircle" size={20} className="text-primary" />
                  Как производится оплата?
                </h3>
                <p className="text-muted-foreground pl-7">
                  Оплата производится поэтапно: 30% аванс после подписания договора, 40% после завершения основных работ, 30% после сдачи объекта и подписания акта выполненных работ. Принимаем наличные и безналичный расчет.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-blue-50" id="examples-old">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            Примеры наших работ
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Подробное описание выполненных проектов
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow border-2 hover:border-primary">
              <CardContent className="pt-6">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                  <Icon name="Home" size={64} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">Полный электромонтаж коттеджа</h3>
                <p className="text-muted-foreground mb-3">
                  Монтаж электропроводки в двухэтажном доме 180 м². Установлено 45 розеток, 28 точек освещения, 3 электрощита.
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Icon name="MapPin" size={16} className="text-primary" />
                    <span>п. Вербилки</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="Calendar" size={16} className="text-primary" />
                    <span>Октябрь 2024</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 hover:border-primary">
              <CardContent className="pt-6">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                  <Icon name="Building" size={64} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">Электрика в новостройке</h3>
                <p className="text-muted-foreground mb-3">
                  Комплексный электромонтаж в 3-комнатной квартире. Скрытая проводка, современные розетки и выключатели, LED-освещение.
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Icon name="MapPin" size={16} className="text-primary" />
                    <span>г. Талдом</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="Calendar" size={16} className="text-primary" />
                    <span>Сентябрь 2024</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 hover:border-primary">
              <CardContent className="pt-6">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                  <Icon name="Store" size={64} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">Электроснабжение магазина</h3>
                <p className="text-muted-foreground mb-3">
                  Монтаж силовой и осветительной сети в торговом помещении. Установка трехфазного ввода, аварийное освещение.
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Icon name="MapPin" size={16} className="text-primary" />
                    <span>г. Талдом</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="Calendar" size={16} className="text-primary" />
                    <span>Август 2024</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 hover:border-primary">
              <CardContent className="pt-6">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                  <Icon name="Zap" size={64} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">Замена проводки в старом доме</h3>
                <p className="text-muted-foreground mb-3">
                  Полная замена алюминиевой проводки на медную. Модернизация электрощита, установка защитной автоматики.
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Icon name="MapPin" size={16} className="text-primary" />
                    <span>д. Квашонки</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="Calendar" size={16} className="text-primary" />
                    <span>Июль 2024</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 hover:border-primary">
              <CardContent className="pt-6">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                  <Icon name="Lightbulb" size={64} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">Уличное освещение участка</h3>
                <p className="text-muted-foreground mb-3">
                  Монтаж системы освещения территории частного дома. Установлено 12 фонарей с датчиками движения и сумеречными реле.
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Icon name="MapPin" size={16} className="text-primary" />
                    <span>д. Ермолино</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="Calendar" size={16} className="text-primary" />
                    <span>Июнь 2024</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 hover:border-primary">
              <CardContent className="pt-6">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                  <Icon name="Shield" size={64} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">Электрика в бане и гараже</h3>
                <p className="text-muted-foreground mb-3">
                  Монтаж влагозащищенной проводки в бане. Подключение электроинструмента в гараже, установка силовых розеток.
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Icon name="MapPin" size={16} className="text-primary" />
                    <span>п. Северный</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="Calendar" size={16} className="text-primary" />
                    <span>Май 2024</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="contacts" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            Контакты
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Свяжитесь с нами удобным способом
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-2">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-6 text-foreground">Наши контакты</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Icon name="MapPin" size={24} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Адрес офиса</p>
                      <p className="text-muted-foreground">г. Талдом, ул. Ленина, д. 25, офис 12</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Icon name="Phone" size={24} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Телефон</p>
                      <a href="tel:+79991234567" className="text-primary hover:underline text-lg">
                        +7 (999) 123-45-67
                      </a>
                      <p className="text-sm text-muted-foreground mt-1">График работы:</p>
                      <p className="text-sm text-muted-foreground">Пн-Пт: 9:00 - 18:00</p>
                      <p className="text-sm text-muted-foreground">Сб: 10:00 - 16:00</p>
                      <p className="text-sm text-muted-foreground">Вс: Выходной</p>
                      <p className="text-xs text-primary mt-1">* Аварийная служба 24/7</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Icon name="Mail" size={24} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Email</p>
                      <a href="mailto:info@electroservis-taldom.ru" className="text-primary hover:underline">
                        info@electroservis-taldom.ru
                      </a>
                    </div>
                  </div>

                  <div className="border-t pt-4 mt-4">
                    <p className="font-semibold mb-3 text-foreground">Мы в социальных сетях</p>
                    <div className="flex gap-3">
                      <a 
                        href="https://vk.com/electroservis_taldom" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-blue-100 hover:bg-primary hover:text-white transition-colors p-3 rounded-lg inline-flex items-center gap-2 text-primary font-semibold"
                      >
                        <Icon name="Share2" size={20} />
                        ВКонтакте
                      </a>
                      <a 
                        href="https://t.me/electroservis_taldom" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-blue-100 hover:bg-primary hover:text-white transition-colors p-3 rounded-lg inline-flex items-center gap-2 text-primary font-semibold"
                      >
                        <Icon name="Send" size={20} />
                        Telegram
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary bg-blue-50">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-6 text-foreground">Заказать звонок</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-foreground">Ваше имя</label>
                    <input 
                      type="text" 
                      placeholder="Введите ваше имя"
                      className="w-full px-4 py-3 border-2 border-border rounded-lg focus:border-primary focus:outline-none bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-foreground">Телефон</label>
                    <input 
                      type="tel" 
                      placeholder="+7 (___) ___-__-__"
                      className="w-full px-4 py-3 border-2 border-border rounded-lg focus:border-primary focus:outline-none bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-foreground">Комментарий</label>
                    <textarea 
                      rows={4}
                      placeholder="Опишите вашу задачу"
                      className="w-full px-4 py-3 border-2 border-border rounded-lg focus:border-primary focus:outline-none resize-none bg-white"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg">
                    <Icon name="Phone" size={20} className="mr-2" />
                    Отправить заявку
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="bg-foreground text-background py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Icon name="Zap" size={28} className="text-primary" />
            <span className="text-2xl font-bold text-white">ЭлектроСервис</span>
          </div>
          <p className="text-gray-300 mb-4">
            Электромонтажные работы в Талдоме и Талдомском районе
          </p>
          <div className="flex justify-center gap-6 mb-4 text-gray-300">
            <a href="#about" className="hover:text-primary transition">О компании</a>
            <a href="#advantages" className="hover:text-primary transition">Преимущества</a>
            <a href="#services" className="hover:text-primary transition">Услуги</a>
            <a href="#prices" className="hover:text-primary transition">Цены</a>
            <a href="#portfolio" className="hover:text-primary transition">Портфолио</a>
            <a href="#faq" className="hover:text-primary transition">FAQ</a>
            <a href="#contacts" className="hover:text-primary transition">Контакты</a>
          </div>
          <div className="text-gray-400 text-sm">
            © 2024 ЭлектроСервис. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;