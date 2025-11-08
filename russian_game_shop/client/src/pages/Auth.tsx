import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { Shield, Zap, Lock, CheckCircle2, Chrome, Github, Mail } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function Auth() {
  const { isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isAuthenticated) {
      setLocation('/profile');
    }
  }, [isAuthenticated, setLocation]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Проверка авторизации...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 neon-text-primary">
            Вход в систему
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Войдите в свой аккаунт, чтобы получить доступ к покупкам, истории заказов 
            и эксклюзивным предложениям
          </p>
        </div>

        {/* Main Auth Card */}
        <div className="max-w-md mx-auto mb-12">
          <Card className="gradient-border">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Безопасный вход</CardTitle>
              <CardDescription>
                Используйте вашу учетную запись для быстрого и безопасного входа
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button asChild size="lg" className="w-full">
                <a href={getLoginUrl()}>
                  <Shield className="w-5 h-5 mr-2" />
                  Войти через OAuth
                </a>
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Поддерживаемые провайдеры
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col items-center gap-2 p-3 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                  <Chrome className="w-6 h-6 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Google</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                  <Github className="w-6 h-6 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">GitHub</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                  <Mail className="w-6 h-6 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Email</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="gradient-border">
            <CardHeader>
              <div className="p-3 rounded-lg bg-primary/10 w-fit mb-2 neon-glow-primary">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Быстрый вход</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Войдите за несколько секунд с помощью вашей существующей учетной записи. 
              Не нужно запоминать новые пароли.
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <div className="p-3 rounded-lg bg-secondary/10 w-fit mb-2 neon-glow-secondary">
                <Lock className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle>Максимальная безопасность</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              OAuth-аутентификация обеспечивает высокий уровень защиты ваших данных. 
              Ваши пароли никогда не передаются нам.
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardHeader>
              <div className="p-3 rounded-lg bg-accent/10 w-fit mb-2 neon-glow-accent">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <CardTitle>Защита данных</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Все данные шифруются и хранятся в соответствии с требованиями 
              законодательства РФ о персональных данных.
            </CardContent>
          </Card>
        </div>

        {/* Registration Form Info */}
        <Card className="gradient-border">
          <CardHeader>
            <CardTitle>Форма регистрации клиента</CardTitle>
            <CardDescription>
              Информация, собираемая при регистрации для обработки заказов
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                Обязательные данные
              </h4>
              <ul className="space-y-2 ml-7 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>Имя и фамилия</strong> - для персонализации обслуживания и оформления документов</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>Email</strong> - для отправки кодов активации и уведомлений о заказах</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>Метод входа</strong> - для обеспечения безопасности аккаунта</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                Автоматически собираемые данные
              </h4>
              <ul className="space-y-2 ml-7 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>Дата регистрации</strong> - для учета и статистики</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>Дата последнего входа</strong> - для безопасности аккаунта</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>История заказов</strong> - для отслеживания покупок и поддержки</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                Использование данных
              </h4>
              <ul className="space-y-2 ml-7 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Обработка и выполнение заказов</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Доставка цифровых товаров на указанный email</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Уведомления о статусе заказа</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Техническая поддержка и обслуживание клиентов</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Предотвращение мошенничества</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                <strong>Защита данных:</strong> Все персональные данные обрабатываются в 
                соответствии с Федеральным законом № 152-ФЗ "О персональных данных" и нашей{' '}
                <a href="/privacy" className="text-primary hover:underline">
                  Политикой конфиденциальности
                </a>
                . Мы не передаем ваши данные третьим лицам без вашего явного согласия.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Нажимая "Войти через OAuth", вы соглашаетесь с нашими{' '}
            <a href="/offer" className="text-primary hover:underline">
              Условиями использования
            </a>
            {' '}и{' '}
            <a href="/privacy" className="text-primary hover:underline">
              Политикой конфиденциальности
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
