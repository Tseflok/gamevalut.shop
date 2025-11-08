import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { User, Mail, Calendar, Shield, LogOut, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";

export default function Profile() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: () => {
      logout();
    },
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Загрузка...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12">
        <Card className="gradient-border max-w-md w-full">
          <CardHeader>
            <CardTitle className="text-center">Требуется авторизация</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-center text-muted-foreground">
              Для доступа к личному кабинету необходимо войти в систему
            </p>
            <Button asChild className="w-full">
              <Link href="/login">
                Войти в систему
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 neon-text-primary">Личный кабинет</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* User Info Card */}
          <Card className="gradient-border md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Информация о пользователе
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-muted-foreground mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Имя</p>
                  <p className="font-medium">{user.name || 'Не указано'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-muted-foreground mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{user.email || 'Не указано'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-muted-foreground mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Роль</p>
                  <p className="font-medium">
                    {user.role === 'admin' ? 'Администратор' : 'Пользователь'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Дата регистрации</p>
                  <p className="font-medium">{formatDate(user.createdAt)}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Последний вход</p>
                  <p className="font-medium">{formatDate(user.lastSignedIn)}</p>
                </div>
              </div>

              {user.loginMethod && (
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-muted-foreground mt-1" />
                  <div>
                    <p className="text-sm text-muted-foreground">Метод входа</p>
                    <p className="font-medium capitalize">{user.loginMethod}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions Card */}
          <Card className="gradient-border">
            <CardHeader>
              <CardTitle>Быстрые действия</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/orders">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Мои заказы
                </Link>
              </Button>

              {user.role === 'admin' && (
                <Button asChild variant="outline" className="w-full justify-start">
                  <Link href="/admin">
                    <Shield className="w-4 h-4 mr-2" />
                    Админ-панель
                  </Link>
                </Button>
              )}

              <Button
                variant="outline"
                className="w-full justify-start text-destructive hover:text-destructive"
                onClick={() => logoutMutation.mutate()}
                disabled={logoutMutation.isPending}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Выйти
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Registration Form Info */}
        <Card className="gradient-border">
          <CardHeader>
            <CardTitle>О регистрации</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              <strong>Регистрация через OAuth:</strong> Наша система использует безопасную 
              OAuth-аутентификацию, которая позволяет вам входить с помощью вашей учетной 
              записи Google, GitHub или других провайдеров.
            </p>
            
            <div>
              <h4 className="font-semibold text-foreground mb-2">Собираемые данные при регистрации:</h4>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Имя и фамилия (из вашего профиля OAuth)</li>
                <li>Адрес электронной почты</li>
                <li>Метод входа (Google, GitHub и т.д.)</li>
                <li>Дата и время регистрации</li>
                <li>Дата последнего входа</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-2">Преимущества OAuth-авторизации:</h4>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Не нужно запоминать дополнительные пароли</li>
                <li>Высокий уровень безопасности</li>
                <li>Быстрая регистрация и вход</li>
                <li>Защита от утечки паролей</li>
                <li>Двухфакторная аутентификация (если включена у провайдера)</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-sm">
                Все ваши персональные данные защищены в соответствии с{' '}
                <Link href="/privacy" className="text-primary hover:underline">
                  Политикой конфиденциальности
                </Link>
                {' '}и не передаются третьим лицам без вашего согласия.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
