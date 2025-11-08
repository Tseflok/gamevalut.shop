import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { ShoppingCart, Zap, Shield, Clock, ChevronRight, Gamepad2, Trophy, Star } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const { data: categories, isLoading: categoriesLoading } = trpc.categories.list.useQuery();
  const { data: featuredProducts, isLoading: productsLoading } = trpc.products.list.useQuery({ isFeatured: true });
  const [cart, setCart] = useState<{ productId: number; quantity: number }[]>([]);

  const addToCart = (productId: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing) {
        return prev.map(item =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const formatPrice = (kopecks: number) => {
    return `${(kopecks / 100).toFixed(2)} ₽`;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 grid-background">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent"></div>
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Мгновенная доставка</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold neon-text-primary">
              GameVault
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Ваш надежный магазин игровых услуг. Пополнение счетов, игровые карты и многое другое.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              {!isAuthenticated ? (
                <Button size="lg" className="neon-glow-primary" asChild>
                  <Link href="/login">
                    Войти <ChevronRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
              ) : (
                <Button size="lg" className="neon-glow-primary" asChild>
                  <Link href="/products">
                    Каталог товаров <ChevronRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
              )}
              <Button size="lg" variant="outline" asChild>
                <Link href="/about">
                  О компании
                </Link>
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card/50 border border-border">
                <div className="p-3 rounded-full bg-primary/10 neon-glow-primary">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Мгновенная доставка</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Получите свой заказ в течение 5 минут после оплаты
                </p>
              </div>

              <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card/50 border border-border">
                <div className="p-3 rounded-full bg-secondary/10 neon-glow-secondary">
                  <Shield className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg">Безопасные платежи</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Защищенные транзакции через проверенные платежные системы
                </p>
              </div>

              <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card/50 border border-border">
                <div className="p-3 rounded-full bg-accent/10 neon-glow-accent">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-lg">Поддержка 24/7</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Наша команда всегда готова помочь вам
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      {!categoriesLoading && categories && categories.length > 0 && (
        <section className="py-16 bg-card/30">
          <div className="container">
            <div className="flex items-center gap-3 mb-8">
              <Gamepad2 className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold">Категории</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map(category => (
                <Link key={category.id} href={`/category/${category.slug}`}>
                  <Card className="hover:border-primary transition-all cursor-pointer h-full gradient-border">
                    <CardHeader className="text-center">
                      {category.icon && (
                        <div className="mx-auto mb-2 text-4xl">{category.icon}</div>
                      )}
                      <CardTitle className="text-lg">{category.nameRu}</CardTitle>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products Section */}
      {!productsLoading && featuredProducts && featuredProducts.length > 0 && (
        <section className="py-16">
          <div className="container">
            <div className="flex items-center gap-3 mb-8">
              <Trophy className="w-8 h-8 text-accent" />
              <h2 className="text-3xl font-bold">Популярные товары</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map(product => (
                <Card key={product.id} className="gradient-border overflow-hidden group hover:neon-glow-primary transition-all">
                  {product.imageUrl && (
                    <div className="aspect-video overflow-hidden bg-muted">
                      <img 
                        src={product.imageUrl} 
                        alt={product.nameRu}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-xl">{product.nameRu}</CardTitle>
                      {product.stock > 0 && (
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                          <Star className="w-3 h-3 mr-1" />
                          В наличии
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="line-clamp-2">
                      {product.descriptionRu}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-primary">
                        {formatPrice(product.priceKopecks)}
                      </span>
                      {product.originalPriceKopecks && product.originalPriceKopecks > product.priceKopecks && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(product.originalPriceKopecks)}
                        </span>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="gap-2">
                    <Button 
                      className="flex-1 neon-glow-primary" 
                      onClick={() => addToCart(product.id)}
                      disabled={product.stock === 0}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      В корзину
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href={`/product/${product.slug}`}>
                        Подробнее
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl font-bold">Готовы начать?</h2>
            <p className="text-xl text-muted-foreground">
              Присоединяйтесь к тысячам довольных клиентов и получите свои игровые услуги прямо сейчас
            </p>
            {!isAuthenticated ? (
              <Button size="lg" className="neon-glow-primary" asChild>
                <Link href="/register">
                  Зарегистрироваться <ChevronRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            ) : (
              <Button size="lg" className="neon-glow-primary" asChild>
                <Link href="/products">
                  Начать покупки <ChevronRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
