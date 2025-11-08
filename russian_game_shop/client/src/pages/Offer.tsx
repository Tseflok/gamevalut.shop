import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Offer() {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 neon-text-primary">Публичная оферта</h1>
        
        <Card className="gradient-border">
          <CardContent className="space-y-6 pt-6">
            <section>
              <h2 className="text-2xl font-bold mb-4">1. Общие положения</h2>
              <p className="text-muted-foreground mb-4">
                Настоящая Публичная оферта (далее — «Оферта») является официальным предложением 
                PERENNIALGRACE TRADING LIMITED (далее — «Продавец») заключить договор купли-продажи 
                цифровых товаров и услуг (далее — «Договор») на условиях, изложенных ниже, 
                любому физическому или юридическому лицу (далее — «Покупатель»).
              </p>
              <p className="text-muted-foreground">
                В соответствии со статьей 437 Гражданского кодекса Российской Федерации данный 
                документ является публичной офертой, и в случае принятия изложенных ниже условий 
                лицо, производящее акцепт этой оферты, осуществляет оплату услуг Продавца в 
                соответствии с условиями настоящего Договора.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">2. Предмет договора</h2>
              <p className="text-muted-foreground mb-4">
                2.1. Продавец обязуется предоставить Покупателю цифровые товары и услуги, 
                представленные на сайте GameVault, а Покупатель обязуется принять и оплатить 
                эти товары и услуги на условиях настоящего Договора.
              </p>
              <p className="text-muted-foreground mb-4">
                2.2. Перечень товаров и услуг включает:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Пополнение игровых кошельков (Steam, PlayStation, Xbox и др.)</li>
                <li>Цифровые игровые карты и коды активации</li>
                <li>Подписки на игровые сервисы</li>
                <li>Игровая валюта для мобильных и онлайн-игр</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">3. Момент заключения договора (акцепт)</h2>
              <p className="text-muted-foreground mb-4">
                3.1. Акцептом настоящей оферты является совершение Покупателем следующих действий:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Регистрация на сайте GameVault</li>
                <li>Оформление заказа через форму на сайте</li>
                <li>Оплата заказа любым из доступных способов</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                3.2. Совершение Покупателем действий, указанных в п. 3.1, означает полное и 
                безоговорочное принятие Покупателем условий настоящей Оферты без каких-либо 
                изъятий и ограничений.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">4. Характеристики товаров и услуг</h2>
              <p className="text-muted-foreground mb-4">
                4.1. Все товары и услуги, представленные на сайте, являются цифровыми продуктами 
                и предоставляются в виде кодов активации, ключей или пополнения счетов.
              </p>
              <p className="text-muted-foreground mb-4">
                4.2. Описание, характеристики и цены товаров указаны на страницах товаров на сайте.
              </p>
              <p className="text-muted-foreground">
                4.3. Продавец гарантирует, что все предоставляемые коды и ключи являются 
                подлинными и действительными на момент передачи Покупателю.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">5. Цена товаров и услуг</h2>
              <p className="text-muted-foreground mb-4">
                5.1. Цены на товары и услуги указаны на сайте в российских рублях (₽) и 
                включают все применимые налоги.
              </p>
              <p className="text-muted-foreground">
                5.2. Продавец оставляет за собой право изменять цены на товары и услуги, 
                представленные на сайте. Изменение цен не распространяется на уже оплаченные заказы.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">6. Способы оплаты</h2>
              <p className="text-muted-foreground mb-4">
                6.1. Оплата товаров и услуг производится следующими способами:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Банковские карты (Visa, Mastercard, МИР) через ЮKassa</li>
                <li>Банковские карты через Robokassa</li>
                <li>Банковские карты через CloudPayments</li>
                <li>Электронные кошельки</li>
                <li>Система быстрых платежей (СБП)</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                6.2. Оплата производится в российских рублях.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">7. Процесс оплаты банковской картой</h2>
              <p className="text-muted-foreground mb-4">
                7.1. При выборе оплаты банковской картой Покупатель перенаправляется на 
                защищенную страницу платежной системы.
              </p>
              <p className="text-muted-foreground mb-4">
                7.2. Для оплаты необходимо ввести:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Номер карты</li>
                <li>Срок действия карты</li>
                <li>CVV/CVC код (3 цифры на обратной стороне карты)</li>
                <li>Имя держателя карты</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                7.3. После успешной оплаты Покупатель получает подтверждение на указанный 
                адрес электронной почты.
              </p>
              <p className="text-muted-foreground mt-4">
                7.4. Обработка платежей осуществляется через сертифицированные платежные 
                системы с использованием протокола безопасности SSL/TLS и стандарта PCI DSS.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">8. Условия доставки</h2>
              <p className="text-muted-foreground mb-4">
                8.1. Доставка цифровых товаров осуществляется следующими способами:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Мгновенная доставка: код отображается на сайте сразу после оплаты (1-5 минут)</li>
                <li>Доставка на email: код отправляется на указанный адрес электронной почты (5-30 минут)</li>
                <li>Ручная обработка: для некоторых товаров требуется ручная обработка (до 24 часов)</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                8.2. Срок доставки указан на странице каждого товара.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">9. Политика возврата</h2>
              <p className="text-muted-foreground mb-4">
                9.1. В соответствии с законодательством РФ о защите прав потребителей, 
                цифровые товары надлежащего качества возврату и обмену не подлежат.
              </p>
              <p className="text-muted-foreground mb-4">
                9.2. Возврат средств возможен в следующих случаях:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Предоставленный код не активируется по вине Продавца</li>
                <li>Товар не соответствует описанию на сайте</li>
                <li>Технические проблемы на стороне Продавца, препятствующие доставке товара</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                9.3. Для оформления возврата необходимо обратиться в службу поддержки по 
                адресу binbin6785023@gmail.com в течение 24 часов с момента покупки.
              </p>
              <p className="text-muted-foreground mt-4">
                9.4. Возврат средств осуществляется на карту или счет, с которого была 
                произведена оплата, в течение 5-10 рабочих дней.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">10. Меры безопасности платежных карт</h2>
              <p className="text-muted-foreground mb-4">
                10.1. Все платежи обрабатываются через защищенное соединение с использованием 
                протокола SSL/TLS (256-битное шифрование).
              </p>
              <p className="text-muted-foreground mb-4">
                10.2. Данные банковских карт не хранятся на серверах Продавца и передаются 
                напрямую в платежные системы, сертифицированные по стандарту PCI DSS.
              </p>
              <p className="text-muted-foreground mb-4">
                10.3. Для дополнительной защиты используется технология 3D-Secure 
                (Verified by Visa, Mastercard SecureCode, МИР Accept).
              </p>
              <p className="text-muted-foreground">
                10.4. Продавец не несет ответственности за несанкционированное использование 
                банковской карты третьими лицами.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">11. Гарантии и ответственность</h2>
              <p className="text-muted-foreground mb-4">
                11.1. Продавец гарантирует, что все предоставляемые товары являются подлинными 
                и действительными на момент передачи Покупателю.
              </p>
              <p className="text-muted-foreground mb-4">
                11.2. Гарантийный срок на цифровые товары составляет 24 часа с момента доставки.
              </p>
              <p className="text-muted-foreground">
                11.3. Продавец не несет ответственности за проблемы активации, возникшие 
                по вине третьих сторон (игровых платформ, издателей).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">12. Права и обязанности сторон</h2>
              <h3 className="text-xl font-semibold mb-3">12.1. Продавец обязуется:</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4 mb-4">
                <li>Предоставить товар надлежащего качества</li>
                <li>Обеспечить доставку товара в указанные сроки</li>
                <li>Обеспечить конфиденциальность данных Покупателя</li>
                <li>Предоставить поддержку по вопросам использования товаров</li>
              </ul>
              
              <h3 className="text-xl font-semibold mb-3">12.2. Покупатель обязуется:</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Предоставить достоверную информацию при оформлении заказа</li>
                <li>Своевременно оплатить заказ</li>
                <li>Использовать приобретенные товары в соответствии с их назначением</li>
                <li>Не передавать коды активации третьим лицам до их использования</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">13. Персональные данные</h2>
              <p className="text-muted-foreground mb-4">
                13.1. Обработка персональных данных Покупателя осуществляется в соответствии 
                с Политикой конфиденциальности и Федеральным законом от 27.07.2006 № 152-ФЗ 
                «О персональных данных».
              </p>
              <p className="text-muted-foreground">
                13.2. Принимая условия настоящей Оферты, Покупатель дает согласие на обработку 
                своих персональных данных в целях исполнения Договора.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">14. Разрешение споров</h2>
              <p className="text-muted-foreground mb-4">
                14.1. Все споры и разногласия решаются путем переговоров.
              </p>
              <p className="text-muted-foreground">
                14.2. В случае невозможности урегулирования спора путем переговоров, 
                спор подлежит разрешению в соответствии с законодательством Российской Федерации.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">15. Заключительные положения</h2>
              <p className="text-muted-foreground mb-4">
                15.1. Настоящая Оферта вступает в силу с момента размещения на сайте и 
                действует до момента отзыва Продавцом.
              </p>
              <p className="text-muted-foreground mb-4">
                15.2. Продавец оставляет за собой право вносить изменения в условия Оферты 
                без предварительного уведомления Покупателя.
              </p>
              <p className="text-muted-foreground">
                15.3. Актуальная версия Оферты всегда доступна на сайте по адресу: 
                gamevault.ru/offer
              </p>
            </section>

            <section className="border-t border-border pt-6">
              <h2 className="text-2xl font-bold mb-4">Реквизиты Продавца</h2>
              <div className="text-muted-foreground space-y-2">
                <p><strong>Наименование:</strong> PERENNIALGRACE TRADING LIMITED</p>
                <p><strong>Адрес:</strong> FLAT 2304, 23/F, HO KING, COMMERCIAL CENTRE, 2-16 FA YUEN STREET, MONG KOK, HONG KONG</p>
                <p><strong>ИНН:</strong> 7 7 5 0 0 2 3 1 - 0 0 0 - 1 2 - 2 0 - 8</p>
                <p><strong>Телефон:</strong> +852 67225983</p>
                <p><strong>Email:</strong> binbin6785023@gmail.com</p>
              </div>
            </section>

            <div className="text-center text-sm text-muted-foreground mt-8 pt-6 border-t border-border">
              <p>Дата публикации: 04 ноября 2025 г.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
