import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { Link, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Cart() {
  const { isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();
  
  const { data: cartItems, isLoading: cartLoading } = trpc.cart.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  
  const trpcUtils = trpc.useUtils();
  
  const updateQuantityMutation = trpc.cart.updateQuantity.useMutation({
    onSuccess: () => {
      trpcUtils.cart.list.invalidate();
    },
    onError: (error) => {
      toast.error("❌ " + (error.message || "Ошибка при обновлении количества"));
    },
  });
  
  const removeItemMutation = trpc.cart.remove.useMutation({
    onSuccess: () => {
      toast.success("🗑️ Товар удален из корзины");
      trpcUtils.cart.list.invalidate();
    },
    onError: (error) => {
      toast.error("❌ " + (error.message || "Ошибка при удалении товара"));
    },
  });

  if (loading || cartLoading) {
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
              Для доступа к корзине необходимо войти в систему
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

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateQuantityMutation.mutate({ id, quantity: newQuantity });
  };

  const removeItem = (id: number) => {
    removeItemMutation.mutate({ id });
  };

  const formatPrice = (kopecks: number) => {
    return `${(kopecks / 100).toFixed(2)} ₽`;
  };

  const total = cartItems?.reduce((sum, item) => sum + (item.product?.priceKopecks || 0) * item.quantity, 0) || 0;

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-screen py-12">
        <div className="container max-w-4xl">
          <h1 className="text-4xl font-bold mb-8 neon-text-primary">Корзина</h1>
          
          <Card className="gradient-border text-center py-12">
            <CardContent>
              <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">Корзина пуста</h3>
              <p className="text-muted-foreground mb-6">
                Добавьте товары из каталога, чтобы начать покупки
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

  const handleCheckout = () => {
    setLocation("/checkout");
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-6xl">
        <h1 className="text-4xl font-bold mb-8 neon-text-primary">Корзина</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <Card key={item.id} className="gradient-border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    {item.product?.imageUrl && (
                      <img 
                        src={item.product?.imageUrl || ''} 
                        alt={item.product?.nameRu || ''}
                        className="w-20 h-20 object-cover rounded"
                      />
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">{item.product?.nameRu}</h3>
                      <p className="text-sm text-muted-foreground">Категория: {item.product?.categoryId}</p>
                      <p className="text-primary font-bold mt-2">{formatPrice(item.product?.priceKopecks || 0)}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1 || updateQuantityMutation.isPending}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={updateQuantityMutation.isPending}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(item.id)}
                      className="text-destructive hover:text-destructive"
                      disabled={removeItemMutation.isPending}
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="gradient-border sticky top-20">
              <CardHeader>
                <CardTitle>Итого</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Товары ({cartItems.length})</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Доставка</span>
                    <span className="text-primary">Бесплатно</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold">Всего</span>
                    <span className="text-2xl font-bold neon-text-primary">
                      {formatPrice(total)}
                    </span>
                  </div>

                  <Button 
                    className="w-full neon-glow-primary" 
                    size="lg"
                    onClick={handleCheckout}
                  >
                    Оформить заказ
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>

                <div className="pt-4 border-t border-border text-sm text-muted-foreground">
                  <p className="mb-2">✓ Мгновенная доставка кода</p>
                  <p className="mb-2">✓ Безопасные платежи</p>
                  <p>✓ Поддержка 24/7</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/products">
              ← Продолжить покупки
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
