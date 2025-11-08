import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getLoginUrl } from "@/const";
import { CreditCard, Shield, Check, Loader2, ShoppingCart } from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { toast } from "sonner";

export default function Checkout() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [customerName, setCustomerName] = useState(user?.name || "");
  const [customerEmail, setCustomerEmail] = useState(user?.email || "");
  const [customerNote, setCustomerNote] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Fetch cart items
  const { data: cartItems, isLoading: cartLoading } = trpc.cart.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  // Create order mutation
  const createOrderMutation = trpc.orders.create.useMutation();
  
  // Create payment link mutation
  const createPaymentMutation = trpc.payment.createPaymentLink.useMutation();

  // Update email when user data loads
  useEffect(() => {
    if (user?.email) {
      setCustomerEmail(user.email);
    }
    if (user?.name) {
      setCustomerName(user.name);
    }
  }, [user]);

  if (authLoading || cartLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin h-12 w-12 text-primary mx-auto mb-4" />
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
              Для оформления заказа необходимо войти в систему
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

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12">
        <Card className="gradient-border max-w-md w-full">
          <CardHeader>
            <CardTitle className="text-center flex items-center justify-center gap-2">
              <ShoppingCart className="w-6 h-6" />
              Корзина пуста
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-center text-muted-foreground">
              Добавьте товары в корзину перед оформлением заказа
            </p>
            <Button onClick={() => setLocation("/products")} className="w-full">
              Перейти к каталогу
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const subtotal = cartItems.reduce((sum, item) => {
    const price = item.product?.priceKopecks || 0;
    return sum + (price * item.quantity);
  }, 0);
  const total = subtotal;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!customerEmail || !customerName) {
      toast.error("Пожалуйста, заполните все обязательные поля");
      return;
    }

    setIsProcessing(true);

    try {
      // Step 1: Create order
      const orderItems = cartItems.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
      }));

      const orderResult = await createOrderMutation.mutateAsync({
        items: orderItems,
        customerEmail,
        customerName,
        customerNote: customerNote || undefined,
      });

      // Step 2: Create payment link
      const paymentResult = await createPaymentMutation.mutateAsync({
        orderId: orderResult.orderId,
      });

      if (paymentResult.success && paymentResult.paymentUrl) {
        // Redirect to payment page
        toast.success("Заказ создан! Перенаправление на страницу оплаты...");
        
        // Open payment URL in new window or redirect
        window.location.href = paymentResult.paymentUrl;
      } else {
        throw new Error("Не удалось создать ссылку на оплату");
      }
    } catch (error: any) {
      console.error("Checkout error:", error);
      toast.error("Ошибка при оформлении заказа", {
        description: error.message || "Попробуйте еще раз позже",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-6xl">
        <h1 className="text-4xl font-bold mb-8 neon-text-primary">Оформление заказа</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Order Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information */}
              <Card className="gradient-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold">
                      1
                    </span>
                    Контактная информация
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Имя *</Label>
                    <Input
                      id="name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Введите ваше имя"
                      required
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                      className="bg-background/50"
                    />
                    <p className="text-xs text-muted-foreground">
                      Коды активации будут отправлены на этот email
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="note">Комментарий к заказу (необязательно)</Label>
                    <Textarea
                      id="note"
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder="Дополнительная информация..."
                      className="bg-background/50 min-h-[80px]"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card className="gradient-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold">
                      2
                    </span>
                    Способ оплаты
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/10 border border-primary/20">
                      <CreditCard className="w-5 h-5 text-primary mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">NAPS Payment Gateway</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          Безопасная оплата через международный платежный шлюз NAPS
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <span className="text-xs px-2 py-1 rounded bg-background/50">Банковские карты</span>
                          <span className="text-xs px-2 py-1 rounded bg-background/50">Электронные кошельки</span>
                          <span className="text-xs px-2 py-1 rounded bg-background/50">Криптовалюта</span>
                        </div>
                      </div>
                      <Check className="w-5 h-5 text-primary" />
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground p-3 rounded-lg bg-muted/50">
                      <Shield className="w-4 h-4" />
                      <span>Все платежи защищены RSA2 шифрованием (SHA256WithRSA)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="gradient-border sticky top-4">
                <CardHeader>
                  <CardTitle>Ваш заказ</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Cart Items */}
                  <div className="space-y-3">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <div className="flex-1">
                          <p className="font-medium">{item.product?.nameRu}</p>
                          <p className="text-muted-foreground text-xs">
                            Количество: {item.quantity}
                          </p>
                        </div>
                        <p className="font-semibold">
                          {((item.product?.priceKopecks || 0) * item.quantity / 100).toFixed(2)} ₽
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Подытог</span>
                      <span>{(subtotal / 100).toFixed(2)} ₽</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>Итого</span>
                      <span className="neon-text-primary">{(total / 100).toFixed(2)} ₽</span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Обработка...
                      </>
                    ) : (
                      <>
                        <CreditCard className="mr-2 h-4 w-4" />
                        Перейти к оплате
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    Нажимая кнопку, вы соглашаетесь с{" "}
                    <a href="/offer" className="text-primary hover:underline">
                      публичной офертой
                    </a>
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
