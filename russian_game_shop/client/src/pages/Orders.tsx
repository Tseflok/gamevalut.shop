import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getLoginUrl } from "@/const";
import { Package, Calendar, CreditCard, Download } from "lucide-react";
import { Link } from "wouter";

interface Order {
  id: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  total: number;
  items: {
    name: string;
    quantity: number;
    price: number;
  }[];
  paymentMethod: string;
}

const mockOrders: Order[] = [
  {
    id: 1001,
    date: '2025-11-04T10:30:00',
    status: 'completed',
    total: 1199,
    items: [
      { name: 'Steam Wallet 500₽', quantity: 1, price: 500 },
      { name: 'PlayStation Plus 1 месяц', quantity: 1, price: 699 }
    ],
    paymentMethod: 'ЮKassa'
  },
  {
    id: 1000,
    date: '2025-11-03T15:20:00',
    status: 'completed',
    total: 799,
    items: [
      { name: 'Xbox Game Pass Ultimate 1 месяц', quantity: 1, price: 799 }
    ],
    paymentMethod: 'Robokassa'
  }
];

export default function Orders() {
  const { isAuthenticated, loading } = useAuth();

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

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12">
        <Card className="gradient-border max-w-md w-full">
          <CardHeader>
            <CardTitle className="text-center">Требуется авторизация</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-center text-muted-foreground">
              Для просмотра заказов необходимо войти в систему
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

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/50">Выполнен</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50">В обработке</Badge>;
      case 'failed':
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/50">Отменён</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (mockOrders.length === 0) {
    return (
      <div className="min-h-screen py-12">
        <div className="container max-w-4xl">
          <h1 className="text-4xl font-bold mb-8 neon-text-primary">Мои заказы</h1>
          
          <Card className="gradient-border text-center py-12">
            <CardContent>
              <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">У вас пока нет заказов</h3>
              <p className="text-muted-foreground mb-6">
                Начните покупки в нашем каталоге
              </p>
              <Button asChild>
                <Link href="/products">
                  Перейти в каталог
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 neon-text-primary">Мои заказы</h1>

        <div className="space-y-6">
          {mockOrders.map(order => (
            <Card key={order.id} className="gradient-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-3">
                      <span>Заказ #{order.id}</span>
                      {getStatusBadge(order.status)}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {formatDate(order.date)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold neon-text-primary">
                      {order.total.toLocaleString('ru-RU')} ₽
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 justify-end mt-1">
                      <CreditCard className="w-4 h-4" />
                      {order.paymentMethod}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Order Items */}
                <div className="space-y-2">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Количество: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">{item.price.toLocaleString('ru-RU')} ₽</p>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                {order.status === 'completed' && (
                  <div className="flex gap-3 pt-4">
                    <Button variant="outline" className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Скачать коды
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Повторить заказ
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Help Section */}
        <Card className="gradient-border mt-8">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2">Нужна помощь?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Если у вас возникли вопросы по заказу, свяжитесь с нашей службой поддержки
            </p>
            <Button asChild variant="outline">
              <Link href="/contacts">
                Связаться с поддержкой
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
