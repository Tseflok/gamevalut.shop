import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { ShoppingCart, Star, Search, Filter } from "lucide-react";
import { Link } from "wouter";
import { useState, useMemo } from "react";
import { getLoginUrl } from "@/const";
import { toast } from "sonner";

export default function Products() {
  const { isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: categories } = trpc.categories.list.useQuery();
  const { data: products, isLoading } = trpc.products.list.useQuery(
    selectedCategory !== "all" ? { categoryId: parseInt(selectedCategory) } : undefined
  );
  const { data: cartItems } = trpc.cart.list.useQuery(undefined, { enabled: isAuthenticated });
  const addToCartMutation = trpc.cart.add.useMutation({
    onSuccess: () => {
      toast.success("✅ Товар успешно добавлен в корзину!", {
        description: "Перейдите в корзину для оформления заказа",
      });
      trpcUtils.cart.list.invalidate();
    },
    onError: (error) => {
      toast.error("❌ " + (error.message || "Ошибка при добавлении в корзину"));
    },
  });

  const trpcUtils = trpc.useUtils();

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    if (!searchQuery) return products;
    
    const query = searchQuery.toLowerCase();
    return products.filter(p => 
      p.nameRu.toLowerCase().includes(query) ||
      p.nameEn.toLowerCase().includes(query) ||
      p.descriptionRu?.toLowerCase().includes(query)
    );
  }, [products, searchQuery]);

  const cartItemCount = useMemo(() => {
    if (!cartItems) return 0;
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  const addToCart = (productId: number) => {
    addToCartMutation.mutate({ productId, quantity: 1 });
  };

  const formatPrice = (kopecks: number) => {
    return `${(kopecks / 100).toFixed(2)} ₽`;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md w-full gradient-border">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Требуется авторизация</CardTitle>
            <CardDescription>
              Пожалуйста, войдите в систему, чтобы просматривать товары
            </CardDescription>
          </CardHeader>
          <CardFooter className="justify-center">
            <Button size="lg" className="neon-glow-primary" asChild>
              <Link href="/login">Войти</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 neon-text-primary">Каталог товаров</h1>
          <p className="text-muted-foreground">
            Выберите нужные игровые услуги из нашего каталога
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Поиск товаров..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-64">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Все категории" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все категории</SelectItem>
              {categories?.map(cat => (
                <SelectItem key={cat.id} value={cat.id.toString()}>
                  {cat.nameRu}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {cartItemCount > 0 && (
            <Button variant="outline" className="gap-2" asChild>
              <Link href="/cart">
                <ShoppingCart className="w-4 h-4" />
                Корзина ({cartItemCount})
              </Link>
            </Button>
          )}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="aspect-video bg-muted"></div>
                <CardHeader>
                  <div className="h-6 bg-muted rounded"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-8 bg-muted rounded w-1/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg">Товары не найдены</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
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
                    {product.stock > 0 ? (
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                        <Star className="w-3 h-3 mr-1" />
                        В наличии
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
                        Нет в наличии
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
                      <>
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(product.originalPriceKopecks)}
                        </span>
                        <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 ml-auto">
                          -{Math.round((1 - product.priceKopecks / product.originalPriceKopecks) * 100)}%
                        </Badge>
                      </>
                    )}
                  </div>
                  {product.deliveryMethod === "instant" && (
                    <p className="text-sm text-muted-foreground mt-2">
                      ⚡ Мгновенная доставка
                    </p>
                  )}
                </CardContent>
                <CardFooter className="gap-2">
                  <Button 
                    className="flex-1 neon-glow-primary" 
                    onClick={() => addToCart(product.id)}
                    disabled={product.stock === 0 || addToCartMutation.isPending}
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
        )}
      </div>
    </div>
  );
}
