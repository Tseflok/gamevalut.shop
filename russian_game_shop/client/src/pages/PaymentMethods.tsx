import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, Smartphone, Wallet, Shield, Clock, CheckCircle2 } from "lucide-react";

export default function PaymentMethods() {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 neon-text-primary">Способы оплаты</h1>
        
        <Card className="gradient-border mb-8">
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-lg">
              Мы принимаем платежи через проверенные российские платежные системы, 
              обеспечивающие максимальную безопасность ваших транзакций.
            </p>
          </CardContent>
        </Card>

        {/* Payment Systems */}
        <div className="space-y-6 mb-12">
          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 neon-glow-primary">
                  <CreditCard className="w-6 h-6 text-primary" />
                </div>
                ЮKassa (ЮMoney)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Универсальная платежная система от Сбербанка, поддерживающая все популярные 
                способы оплаты в России.
              </p>
              <div>
                <h4 className="font-semibold mb-2">Доступные способы оплаты:</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                  <li>Банковские карты (Visa, Mastercard, МИР)</li>
                  <li>ЮMoney кошелек</li>
                  <li>Система быстрых платежей (СБП)</li>
                  <li>Интернет-банкинг (Сбербанк Онлайн, Альфа-Клик и др.)</li>
                  <li>Наличные через терминалы</li>
                </ul>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Обработка платежа: мгновенно</span>
              </div>
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary/10 neon-glow-secondary">
                  <Wallet className="w-6 h-6 text-secondary" />
                </div>
                Robokassa
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Надежный платежный агрегатор с широким выбором способов оплаты и низкими комиссиями.
              </p>
              <div>
                <h4 className="font-semibold mb-2">Доступные способы оплаты:</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                  <li>Банковские карты всех типов</li>
                  <li>Электронные кошельки (QIWI, WebMoney, Яндекс.Деньги)</li>
                  <li>Мобильные платежи</li>
                  <li>Интернет-банкинг</li>
                  <li>Терминалы оплаты</li>
                </ul>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Обработка платежа: мгновенно</span>
              </div>
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/10 neon-glow-accent">
                  <Smartphone className="w-6 h-6 text-accent" />
                </div>
                CloudPayments
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Современная платежная система с удобным интерфейсом и быстрой обработкой платежей.
              </p>
              <div>
                <h4 className="font-semibold mb-2">Доступные способы оплаты:</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                  <li>Банковские карты (Visa, Mastercard, МИР)</li>
                  <li>Apple Pay</li>
                  <li>Google Pay</li>
                  <li>Samsung Pay</li>
                  <li>Рекуррентные платежи (автоплатежи)</li>
                </ul>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Обработка платежа: мгновенно</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Process */}
        <h2 className="text-3xl font-bold mb-6">Процесс оплаты банковской картой</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold">1</span>
                Выбор товара
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Добавьте нужные товары в корзину и перейдите к оформлению заказа
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold">2</span>
                Заполнение данных
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Укажите email для получения товара и выберите способ оплаты
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold">3</span>
                Ввод данных карты
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              На защищенной странице платежной системы введите номер карты, срок действия, CVV-код и имя держателя
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold">4</span>
                Подтверждение 3D-Secure
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Подтвердите платеж кодом из SMS или через приложение банка
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold">5</span>
                Получение товара
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              После успешной оплаты товар будет доставлен на указанный email в течение 1-5 минут
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold">6</span>
                Подтверждение
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Вы получите email с деталями заказа и инструкциями по активации
            </CardContent>
          </Card>
        </div>

        {/* Security Features */}
        <h2 className="text-3xl font-bold mb-6">Меры безопасности платежных транзакций</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                SSL/TLS шифрование
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Все данные передаются по защищенному каналу с 256-битным шифрованием
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                PCI DSS сертификация
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Платежные системы сертифицированы по международному стандарту безопасности PCI DSS
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                3D-Secure защита
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Дополнительная аутентификация через Verified by Visa, Mastercard SecureCode, МИР Accept
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Токенизация данных
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Данные карты не хранятся на наших серверах и заменяются безопасными токенами
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Мониторинг транзакций
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Автоматическая система выявления подозрительных операций и предотвращения мошенничества
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Соответствие 54-ФЗ
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Все платежи проводятся с формированием электронных чеков в соответствии с законом о ККТ
            </CardContent>
          </Card>
        </div>

        {/* Important Information */}
        <Card className="gradient-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-primary" />
              Важная информация
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Комиссии</h4>
              <p>
                Мы не взимаем дополнительных комиссий за оплату. Цена на сайте — это итоговая 
                сумма к оплате. Некоторые банки могут взимать собственные комиссии за операции — 
                уточняйте условия в вашем банке.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-2">Валюта платежей</h4>
              <p>
                Все цены указаны и оплата производится в российских рублях (₽).
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-2">Время обработки</h4>
              <p>
                Платежи обрабатываются мгновенно. В редких случаях обработка может занять до 
                15 минут. Если средства списались, но товар не пришел — обратитесь в поддержку.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-2">Возврат средств</h4>
              <p>
                Возврат средств осуществляется на карту или счет, с которого была произведена 
                оплата. Срок возврата: 5-10 рабочих дней в зависимости от банка.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-2">Поддержка</h4>
              <p>
                Если у вас возникли проблемы с оплатой, свяжитесь с нами:
              </p>
              <ul className="list-none mt-2 space-y-1">
                <li>Email: <a href="mailto:binbin6785023@gmail.com" className="text-primary hover:underline">binbin6785023@gmail.com</a></li>
                <li>Телефон: <a href="tel:+85267225983" className="text-primary hover:underline">+852 67225983</a></li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
