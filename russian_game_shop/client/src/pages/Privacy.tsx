import { Card, CardContent } from "@/components/ui/card";

export default function Privacy() {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 neon-text-primary">Политика конфиденциальности</h1>
        
        <Card className="gradient-border">
          <CardContent className="space-y-6 pt-6">
            <section>
              <h2 className="text-2xl font-bold mb-4">1. Общие положения</h2>
              <p className="text-muted-foreground mb-4">
                Настоящая Политика конфиденциальности персональных данных (далее — «Политика») 
                действует в отношении всей информации, которую PERENNIALGRACE TRADING LIMITED 
                (далее — «Компания») может получить о Пользователе во время использования 
                сайта GameVault.
              </p>
              <p className="text-muted-foreground">
                Использование сайта означает безоговорочное согласие Пользователя с настоящей 
                Политикой и указанными в ней условиями обработки его персональной информации.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">2. Определения</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li><strong>Персональные данные</strong> — любая информация, относящаяся к прямо или косвенно определенному или определяемому физическому лицу</li>
                <li><strong>Обработка персональных данных</strong> — любое действие с персональными данными, включая сбор, запись, систематизацию, накопление, хранение, уточнение, извлечение, использование, передачу, обезличивание, блокирование, удаление, уничтожение</li>
                <li><strong>Конфиденциальность персональных данных</strong> — обязательное для соблюдения требование не допускать распространения персональных данных без согласия субъекта</li>
                <li><strong>Пользователь</strong> — лицо, имеющее доступ к сайту посредством сети Интернет</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">3. Собираемые персональные данные</h2>
              <p className="text-muted-foreground mb-4">
                3.1. При регистрации на сайте Компания собирает следующие данные:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4 mb-4">
                <li>Имя и фамилия</li>
                <li>Адрес электронной почты</li>
                <li>Номер телефона (опционально)</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                3.2. При оформлении заказа дополнительно собираются:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4 mb-4">
                <li>Информация о заказе (товары, количество, стоимость)</li>
                <li>Данные для доставки цифрового товара</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                3.3. Автоматически собираемые данные:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>IP-адрес</li>
                <li>Информация из cookies</li>
                <li>Информация о браузере и устройстве</li>
                <li>Время доступа и посещенные страницы</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">4. Цели обработки персональных данных</h2>
              <p className="text-muted-foreground mb-4">
                4.1. Персональные данные Пользователя обрабатываются в следующих целях:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Идентификация Пользователя и предоставление доступа к личному кабинету</li>
                <li>Обработка и выполнение заказов</li>
                <li>Доставка цифровых товаров</li>
                <li>Связь с Пользователем (уведомления о заказах, ответы на запросы)</li>
                <li>Улучшение качества обслуживания и функциональности сайта</li>
                <li>Проведение статистических и маркетинговых исследований</li>
                <li>Предотвращение мошенничества и обеспечение безопасности</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">5. Правовые основания обработки</h2>
              <p className="text-muted-foreground mb-4">
                5.1. Обработка персональных данных осуществляется на основании:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных»</li>
                <li>Согласия Пользователя на обработку персональных данных</li>
                <li>Договора купли-продажи (публичной оферты)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">6. Способы и сроки обработки</h2>
              <p className="text-muted-foreground mb-4">
                6.1. Обработка персональных данных осуществляется с использованием средств 
                автоматизации и без использования таких средств.
              </p>
              <p className="text-muted-foreground mb-4">
                6.2. Персональные данные хранятся в течение:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4 mb-4">
                <li>Срока действия договора с Пользователем</li>
                <li>Срока, установленного законодательством РФ (для финансовых документов — 5 лет)</li>
                <li>До момента отзыва согласия Пользователем</li>
              </ul>
              <p className="text-muted-foreground">
                6.3. После истечения срока хранения персональные данные уничтожаются.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">7. Передача персональных данных третьим лицам</h2>
              <p className="text-muted-foreground mb-4">
                7.1. Персональные данные могут быть переданы следующим категориям получателей:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4 mb-4">
                <li>Платежные системы (ЮKassa, Robokassa, CloudPayments) — для обработки платежей</li>
                <li>Службы доставки электронной почты — для отправки уведомлений</li>
                <li>Аналитические сервисы — для анализа посещаемости (в обезличенном виде)</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                7.2. Передача персональных данных третьим лицам осуществляется только:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>С согласия Пользователя</li>
                <li>В случаях, предусмотренных законодательством РФ</li>
                <li>Для исполнения договора с Пользователем</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">8. Меры защиты персональных данных</h2>
              <p className="text-muted-foreground mb-4">
                8.1. Компания принимает необходимые организационные и технические меры для 
                защиты персональных данных:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Использование протокола шифрования SSL/TLS для передачи данных</li>
                <li>Ограничение доступа к персональным данным</li>
                <li>Регулярное резервное копирование данных</li>
                <li>Использование антивирусного программного обеспечения</li>
                <li>Мониторинг несанкционированного доступа</li>
                <li>Обучение сотрудников правилам обработки персональных данных</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">9. Cookies и аналитика</h2>
              <p className="text-muted-foreground mb-4">
                9.1. Сайт использует файлы cookies для:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4 mb-4">
                <li>Сохранения настроек Пользователя</li>
                <li>Аутентификации Пользователя</li>
                <li>Сбора статистики посещений</li>
                <li>Улучшения работы сайта</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                9.2. Пользователь может отключить cookies в настройках браузера, однако это 
                может ограничить функциональность сайта.
              </p>
              <p className="text-muted-foreground">
                9.3. Сайт использует системы веб-аналитики для сбора обезличенных данных о 
                посещениях.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">10. Права субъекта персональных данных</h2>
              <p className="text-muted-foreground mb-4">
                10.1. Пользователь имеет право:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Получать информацию о обработке своих персональных данных</li>
                <li>Требовать уточнения, блокирования или уничтожения персональных данных</li>
                <li>Отозвать согласие на обработку персональных данных</li>
                <li>Обжаловать действия Компании в уполномоченный орган по защите прав субъектов персональных данных</li>
                <li>На защиту своих прав и законных интересов, в том числе на возмещение убытков</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">11. Обращения пользователей</h2>
              <p className="text-muted-foreground mb-4">
                11.1. Для реализации своих прав Пользователь может направить письменное 
                обращение по адресу:
              </p>
              <ul className="list-none text-muted-foreground space-y-2 ml-4 mb-4">
                <li><strong>Email:</strong> binbin6785023@gmail.com</li>
                <li><strong>Почтовый адрес:</strong> FLAT 2304, 23/F, HO KING, COMMERCIAL CENTRE, 2-16 FA YUEN STREET, MONG KOK, HONG KONG</li>
              </ul>
              <p className="text-muted-foreground">
                11.2. Компания обязуется рассмотреть обращение в течение 30 дней с момента 
                получения.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">12. Изменение Политики конфиденциальности</h2>
              <p className="text-muted-foreground mb-4">
                12.1. Компания имеет право вносить изменения в настоящую Политику 
                конфиденциальности.
              </p>
              <p className="text-muted-foreground mb-4">
                12.2. Новая редакция Политики вступает в силу с момента ее размещения на 
                сайте, если иное не предусмотрено новой редакцией.
              </p>
              <p className="text-muted-foreground">
                12.3. Актуальная версия Политики всегда доступна по адресу: gamevault.ru/privacy
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">13. Контактная информация</h2>
              <div className="text-muted-foreground space-y-2">
                <p><strong>Оператор персональных данных:</strong> PERENNIALGRACE TRADING LIMITED</p>
                <p><strong>Адрес:</strong> FLAT 2304, 23/F, HO KING, COMMERCIAL CENTRE, 2-16 FA YUEN STREET, MONG KOK, HONG KONG</p>
                <p><strong>ИНН:</strong> 7 7 5 0 0 2 3 1 - 0 0 0 - 1 2 - 2 0 - 8</p>
                <p><strong>Телефон:</strong> +852 67225983</p>
                <p><strong>Email:</strong> binbin6785023@gmail.com</p>
              </div>
            </section>

            <div className="text-center text-sm text-muted-foreground mt-8 pt-6 border-t border-border">
              <p>Дата вступления в силу: 04 ноября 2025 г.</p>
              <p className="mt-2">Последнее обновление: 04 ноября 2025 г.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
