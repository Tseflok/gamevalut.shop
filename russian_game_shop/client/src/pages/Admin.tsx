import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { getLoginUrl } from "@/const";
import { Plus, Edit, Trash2, Package, Users, ShoppingCart } from "lucide-react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'active' | 'inactive';
}

const mockProducts: Product[] = [
  { id: 1, name: "Steam Wallet 500₽", category: "Steam", price: 500, stock: 100, status: 'active' },
  { id: 2, name: "Steam Wallet 1000₽", category: "Steam", price: 1000, stock: 50, status: 'active' },
  { id: 3, name: "PlayStation Plus 1 месяц", category: "PlayStation", price: 699, stock: 75, status: 'active' },
  { id: 4, name: "Xbox Game Pass Ultimate 1 месяц", category: "Xbox", price: 799, stock: 30, status: 'active' },
];

const mockStats = {
  totalProducts: 24,
  totalOrders: 156,
  totalUsers: 89,
  revenue: 125400
};

export default function Admin() {
  const { user, isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();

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
              Для доступа к панели администратора необходимо войти в систему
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

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center py-12">
        <Card className="gradient-border max-w-md w-full">
          <CardHeader>
            <CardTitle className="text-center">Доступ запрещен</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-center text-muted-foreground">
              У вас нет прав для доступа к панели администратора
            </p>
            <Button asChild className="w-full" variant="outline">
              <Link href="/">
                Вернуться на главную
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleEdit = (id: number) => {
    toast.info(`Редактирование продукта #${id}`);
  };

  const handleDelete = (id: number) => {
    toast.success(`Продукт #${id} удален`);
  };

  const getStatusBadge = (status: Product['status']) => {
    return status === 'active' ? (
      <Badge className="bg-green-500/20 text-green-400 border-green-500/50">Активен</Badge>
    ) : (
      <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/50">Неактивен</Badge>
    );
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold neon-text-primary">Панель администратора</h1>
          <Button>
            <Plus className="w-5 h-5 mr-2" />
            Добавить продукт
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="gradient-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Всего продуктов</p>
                  <p className="text-3xl font-bold neon-text-primary">{mockStats.totalProducts}</p>
                </div>
                <div className="p-3 rounded-lg bg-primary/10 neon-glow-primary">
                  <Package className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Всего заказов</p>
                  <p className="text-3xl font-bold neon-text-secondary">{mockStats.totalOrders}</p>
                </div>
                <div className="p-3 rounded-lg bg-secondary/10 neon-glow-secondary">
                  <ShoppingCart className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Пользователей</p>
                  <p className="text-3xl font-bold neon-text-accent">{mockStats.totalUsers}</p>
                </div>
                <div className="p-3 rounded-lg bg-accent/10 neon-glow-accent">
                  <Users className="w-6 h-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Выручка</p>
                  <p className="text-3xl font-bold neon-text-primary">
                    {mockStats.revenue.toLocaleString('ru-RU')} ₽
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-primary/10 neon-glow-primary">
                  <ShoppingCart className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Products Table */}
        <Card className="gradient-border">
          <CardHeader>
            <CardTitle>Управление продуктами</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Название</TableHead>
                  <TableHead>Категория</TableHead>
                  <TableHead>Цена</TableHead>
                  <TableHead>Остаток</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead className="text-right">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockProducts.map(product => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">#{product.id}</TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{product.category}</Badge>
                    </TableCell>
                    <TableCell className="font-semibold">
                      {product.price.toLocaleString('ru-RU')} ₽
                    </TableCell>
                    <TableCell>
                      <span className={product.stock < 50 ? 'text-yellow-400' : ''}>
                        {product.stock} шт.
                      </span>
                    </TableCell>
                    <TableCell>{getStatusBadge(product.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(product.id)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(product.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card className="gradient-border">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Управление заказами</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Просмотр и обработка заказов клиентов
              </p>
              <Button variant="outline" className="w-full">
                Перейти к заказам
              </Button>
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Управление пользователями</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Просмотр списка пользователей и их активности
              </p>
              <Button variant="outline" className="w-full">
                Перейти к пользователям
              </Button>
            </CardContent>
          </Card>

          <Card className="gradient-border">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Отчеты и аналитика</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Статистика продаж и финансовые отчеты
              </p>
              <Button variant="outline" className="w-full">
                Перейти к отчетам
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
