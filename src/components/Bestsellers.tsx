import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import strawberriesImage from "@/assets/product-strawberries.jpg";
import orangesImage from "@/assets/product-oranges.jpg";
import blueberriesImage from "@/assets/product-blueberries.jpg";

const products = [
  {
    name: "Organic Strawberries",
    price: "$6.99",
    unit: "per lb",
    image: strawberriesImage,
    badge: "Bestseller",
  },
  {
    name: "Fresh Oranges",
    price: "$4.99",
    unit: "per lb",
    image: orangesImage,
    badge: "Popular",
  },
  {
    name: "Blueberries",
    price: "$8.99",
    unit: "per lb",
    image: blueberriesImage,
    badge: "Premium",
  },
];

export const Bestsellers = () => {
  return (
    <section className="py-20 px-4 bg-gradient-card">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Our Bestsellers
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Customer favorites, handpicked for quality and taste
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <div
              key={product.name}
              className="bg-card rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group animate-bounce-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                  {product.badge}
                </span>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-card-foreground">
                  {product.name}
                </h3>
                
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-bold text-primary">
                    {product.price}
                  </span>
                  <span className="text-muted-foreground">{product.unit}</span>
                </div>
                
                <Button 
                  className="w-full rounded-full"
                  size="lg"
                  variant="hero"
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
