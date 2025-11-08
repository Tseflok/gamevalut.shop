import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, XCircle, Clock, Mail } from "lucide-react";

export default function ReturnPolicy() {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 neon-text-primary">Политика возврата и условия доставки</h1>
        
        {/* Return Policy */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Политика возврата</h2>
          
          <Card className="gradient-border mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-primary" />
                Общие положения
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                В соответствии с Законом РФ «О защите прав потребителей» и Постановлением 
                Правительства РФ от 31.12.2020 № 2463, цифровые товары надлежащего качества 
                (программное обеспечение, цифровые коды, электронные ключи) не подлежат возврату 
                и обмену.
              </p>
              <p>
                Это связано с тем, что после передачи цифрового товара покупателю невозможно 
                проконтролировать его использование и вернуть в первоначальное состояние.
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card className="gradient-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Возврат возможен
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Код не активируется по технической ошибке продавца</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Товар не соответствует описанию на сайте</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Код был использован до момента передачи покупателю</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Технические проблемы на стороне продавца, препятствующие доставке</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Ошибочное списание средств (двойная оплата)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="gradient-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <XCircle className="w-5 h-5 text-destructive" />
                  Возврат невозможен
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>Код был успешно активирован покупателем</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>Покупатель передумал или ошибся при выборе товара</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>Проблемы активации на стороне игровой платформы (Steam, PlayStation и т.д.)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>Несовместимость с регионом аккаунта покупателя (если регион был указан в описании)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>Прошло более 24 часов с момента получения товара</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle>Процедура возврата</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">1. Срок обращения</h4>
                <p className="text-muted-foreground">
                  Заявление на возврат должно быть подано в течение <strong>24 часов</strong> с 
                  момента получения товара.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">2. Способ обращения</h4>
                <p className="text-muted-foreground mb-2">
                  Направьте письмо на адрес: <a href="mailto:binbin6785023@gmail.com" className="text-primary hover:underline">binbin6785023@gmail.com</a>
                </p>
                <p className="text-muted-foreground">
                  В письме укажите:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4 mt-2">
                  <li>Номер заказа</li>
                  <li>Дату покупки</li>
                  <li>Название товара</li>
                  <li>Причину возврата</li>
                  <li>Скриншоты, подтверждающие проблему (если применимо)</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">3. Рассмотрение заявки</h4>
                <p className="text-muted-foreground">
                  Мы рассмотрим вашу заявку в течение <strong>1-3 рабочих дней</strong> и 
                  свяжемся с вами для уточнения деталей.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">4. Возврат средств</h4>
                <p className="text-muted-foreground">
                  После одобрения заявки возврат осуществляется на карту или счет, с которого 
                  была произведена оплата, в течение <strong>5-10 рабочих дней</strong>. Точный 
                  срок зависит от вашего банка.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Delivery Terms */}
        <section>
          <h2 className="text-3xl font-bold mb-6">Условия доставки</h2>
          
          <Card className="gradient-border mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-6 h-6 text-primary" />
                Способы и сроки доставки
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold text-lg mb-3">Мгновенная доставка (1-5 минут)</h4>
                <p className="text-muted-foreground mb-3">
                  Применяется для большинства товаров. После успешной оплаты код активации 
                  отображается на странице заказа и отправляется на указанный email.
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>Товары с мгновенной доставкой:</strong> пополнение Steam Wallet, 
                  большинство игровых карт и подписок.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-lg mb-3">Стандартная доставка (5-30 минут)</h4>
                <p className="text-muted-foreground mb-3">
                  Применяется для товаров, требующих проверки или подготовки. Код отправляется 
                  на email после обработки заказа.
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>Товары со стандартной доставкой:</strong> некоторые игровые ключи, 
                  региональные карты.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-lg mb-3">Ручная обработка (до 24 часов)</h4>
                <p className="text-muted-foreground mb-3">
                  Применяется для редких или специальных товаров, требующих индивидуальной 
                  обработки. Вы получите уведомление, когда заказ будет готов.
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>Товары с ручной обработкой:</strong> эксклюзивные издания, 
                  предзаказы, специальные акции.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="gradient-border mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-6 h-6 text-primary" />
                Формат доставки
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <div>
                <h4 className="font-semibold text-foreground mb-2">1. Отображение на сайте</h4>
                <p>
                  Код активации отображается в личном кабинете в разделе «Мои заказы». 
                  Вы можете скопировать его одним нажатием.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">2. Email-уведомление</h4>
                <p>
                  На указанный при оформлении заказа адрес электронной почты приходит письмо с:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                  <li>Кодом активации</li>
                  <li>Инструкцией по активации</li>
                  <li>Деталями заказа</li>
                  <li>Ссылкой на страницу активации (если применимо)</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">3. Инструкции по активации</h4>
                <p>
                  К каждому товару прилагается подробная инструкция по активации кода на 
                  соответствующей платформе (Steam, PlayStation Network, Xbox Live и т.д.).
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle>Важная информация о доставке</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Проверьте email</h4>
                <p>
                  Убедитесь, что вы правильно указали адрес электронной почты при оформлении 
                  заказа. Проверьте папку «Спам», если письмо не пришло в течение указанного срока.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Сохраните код</h4>
                <p>
                  Рекомендуем сохранить код активации и письмо с заказом до момента успешной 
                  активации товара.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Задержка доставки</h4>
                <p>
                  Если товар не был доставлен в указанный срок, проверьте статус заказа в 
                  личном кабинете. Если проблема не решена — свяжитесь с поддержкой:
                </p>
                <ul className="list-none mt-2 space-y-1">
                  <li>Email: <a href="mailto:binbin6785023@gmail.com" className="text-primary hover:underline">binbin6785023@gmail.com</a></li>
                  <li>Телефон: <a href="tel:+85267225983" className="text-primary hover:underline">+852 67225983</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Региональные ограничения</h4>
                <p>
                  Некоторые товары имеют региональные ограничения активации. Эта информация 
                  всегда указана в описании товара. Внимательно читайте описание перед покупкой.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Стоимость доставки</h4>
                <p>
                  Доставка цифровых товаров <strong>бесплатна</strong>. Цена на сайте — это 
                  итоговая стоимость товара без дополнительных сборов.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Contact Support */}
        <Card className="gradient-border mt-8">
          <CardHeader>
            <CardTitle>Нужна помощь?</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p className="mb-4">
              Если у вас возникли вопросы по возврату или доставке, наша служба поддержки 
              готова помочь вам 24/7.
            </p>
            <div className="space-y-2">
              <p><strong>Email:</strong> <a href="mailto:binbin6785023@gmail.com" className="text-primary hover:underline">binbin6785023@gmail.com</a></p>
              <p><strong>Телефон:</strong> <a href="tel:+85267225983" className="text-primary hover:underline">+852 67225983</a></p>
              <p className="text-sm mt-4">Среднее время ответа: 1-3 часа</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
