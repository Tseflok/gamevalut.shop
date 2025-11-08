import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Check, Clock, Shield, Zap } from "lucide-react";
import { useRoute, Link } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  inStock: boolean;
  features: string[];
  deliveryTime: string;
}

const mockProducts: Record<number, Product> = {
  1: {
    id: 1,
    name: "Steam Wallet 500₽",
    description: "Пополнение кошелька Steam на 500 рублей. Мгновенная доставка кода активации на указанный email. Код действителен на территории РФ.",
    price: 500,
    originalPrice: 550,
    category: "Steam",
    inStock: true,
    features: [
      "Мгновенная доставка кода",
      "Официальный код активации",
      "Действителен на территории РФ",
      "Срок действия не ограничен",
      "Поддержка 24/7"
    ],
    deliveryTime: "5 минут"
  },
  2: {
    id: 2,
    name: "Steam Wallet 1000₽",
    description: "Пополнение кошелька Steam на 1000 рублей. Быстрая доставка цифрового кода. Используйте для покупки игр, DLC и внутриигровых предметов.",
    price: 1000,
    originalPrice: 1100,
    category: "Steam",
    inStock: true,
    features: [
      "Мгновенная доставка",
      "Лицензионный код",
      "Для региона РФ",
      "Без срока действия",
      "Гарантия возврата"
    ],
    deliveryTime: "5 минут"
  },
  3: {
    id: 3,
    name: "PlayStation Plus 1 месяц",
    description: "Подписка PlayStation Plus на 1 месяц. Получите доступ к онлайн-играм и бесплатным играм месяца. Мгновенная активация.",
    price: 699,
    category: "PlayStation",
    inStock: true,
    features: [
      "Онлайн-мультиплеер",
      "Бесплатные игры каждый месяц",
      "Эксклюзивные скидки",
      "Облачное хранилище",
      "Мгновенная активация"
    ],
    deliveryTime: "5 минут"
  },
  4: {
    id: 4,
    name: "Xbox Game Pass Ultimate 1 месяц",
    description: "Xbox Game Pass Ultimate на 1 месяц. Доступ к сотням игр на Xbox и ПК. Включает Xbox Live Gold и EA Play.",
    price: 799,
    originalPrice: 899,
    category: "Xbox",
    inStock: true,
    features: [
      "Доступ к сотням игр",
      "Игры на Xbox и ПК",
      "Включает EA Play",
      "Онлайн-мультиплеер",
      "Новые игры в день выхода"
    ],
    deliveryTime: "5 минут"
  }
};

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const { isAuthenticated } = useAuth();
  const [quantity, setQuantity] = useState(1);
  
  const productId = params?.id ? parseInt(params.id) : 1;
  const product = mockProducts[productId] || mockProducts[1];

  const handleAddToCart = () => {
    toast.success(`${product.name} добавлен в корзину`, {
      description: `Количество: ${quantity}`
    });
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      toast.error("Требуется авторизация", {
        description: "Войдите в систему для оформления заказа"
      });
      return;
    }
    toast.success("Переход к оформлению заказа");
  };

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-6xl">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary transition-colors">
            Главная
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-primary transition-colors">
            Каталог
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Image & Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Product Card */}
            <Card className="gradient-border">
              <CardContent className="p-8">
                {/* Category Badge */}
                <Badge className="mb-4">{product.category}</Badge>
                
                {/* Product Name */}
                <h1 className="text-4xl font-bold mb-4 neon-text-primary">
                  {product.name}
                </h1>

                {/* Stock Status */}
                <div className="flex items-center gap-2 mb-6">
                  {product.inStock ? (
                    <>
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-green-400 font-medium">В наличии</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-5 h-5 text-yellow-400" />
                      <span className="text-yellow-400 font-medium">Временно недоступно</span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {product.description}
                </p>
              </CardContent>
            </Card>

            {/* Features */}
            <Card className="gradient-border">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Особенности</h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Delivery Info */}
            <Card className="gradient-border">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Информация о доставке</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 neon-glow-primary">
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Мгновенная доставка</p>
                      <p className="text-sm text-muted-foreground">
                        Код придет на email в течение {product.deliveryTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-secondary/10 neon-glow-secondary">
                      <Shield className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Гарантия качества</p>
                      <p className="text-sm text-muted-foreground">
                        Официальные коды активации
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-accent/10 neon-glow-accent">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Поддержка 24/7</p>
                      <p className="text-sm text-muted-foreground">
                        Всегда готовы помочь
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Purchase Card */}
          <div className="lg:col-span-1">
            <Card className="gradient-border sticky top-20">
              <CardContent className="p-6 space-y-6">
                {/* Price */}
                <div>
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-4xl font-bold neon-text-primary">
                      {product.price.toLocaleString('ru-RU')} ₽
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        {product.originalPrice.toLocaleString('ru-RU')} ₽
                      </span>
                    )}
                  </div>
                  {discount > 0 && (
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                      Скидка {discount}%
                    </Badge>
                  )}
                </div>

                {/* Quantity */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Количество
                  </label>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      -
                    </Button>
                    <span className="w-12 text-center font-semibold text-lg">
                      {quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      +
                    </Button>
                  </div>
                </div>

                {/* Total */}
                <div className="pt-4 border-t border-border">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-muted-foreground">Итого:</span>
                    <span className="text-2xl font-bold neon-text-primary">
                      {(product.price * quantity).toLocaleString('ru-RU')} ₽
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={handleBuyNow}
                    disabled={!product.inStock}
                  >
                    Купить сейчас
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    В корзину
                  </Button>
                </div>

                {/* Security Info */}
                <div className="pt-4 border-t border-border text-sm text-muted-foreground space-y-2">
                  <p className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    Безопасная оплата
                  </p>
                  <p className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    Мгновенная доставка
                  </p>
                  <p className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    Гарантия возврата
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Back to Catalog */}
        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/products">
              ← Вернуться в каталог
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
