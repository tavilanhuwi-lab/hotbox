import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PRODUCTS } from "@/lib/data";

const colorMap = {
  fire: { border: "border-fire/20", bg: "bg-fire/5", text: "text-fire", badge: "bg-fire/15 text-fire border-fire/20" },
  gold: { border: "border-gold/20", bg: "bg-gold/5", text: "text-gold", badge: "bg-gold/15 text-gold border-gold/20" },
  steam: { border: "border-steam/20", bg: "bg-steam/5", text: "text-steam", badge: "bg-steam/15 text-steam border-steam/20" },
};

export function ProductsSection() {
  return (
    <section id="products" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-3">
          <span className="text-fire text-sm font-medium tracking-widest uppercase">02</span>
          <div className="h-px flex-1 bg-gradient-to-r from-fire/30 to-transparent max-w-[80px]" />
        </div>
        <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-warm-white mb-2">
          Product Line
        </h2>
        <p className="text-white/50 max-w-xl mb-12">
          Three SKUs designed to pair with the most popular ramen brands. Start with Classic, expand based on pilot data.
        </p>

        {/* Product image */}
        <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden mb-12 border border-white/5">
          <Image
            src="/images/product-boxes.png"
            alt="HOT-BOX product lineup — Classic, Spicy, and Light boxes"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
        </div>

        {/* Product cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => {
            const colors = colorMap[product.color];
            return (
              <Card
                key={product.name}
                className={`bg-card/50 backdrop-blur-sm ${colors.border} border hover:border-opacity-50 transition-all duration-300 group`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-2xl">{product.emoji}</span>
                      <h3 className={`text-xl font-bold mt-2 ${colors.text}`}>{product.name}</h3>
                    </div>
                    <Badge variant="outline" className={`text-[10px] uppercase tracking-wider ${colors.badge}`}>
                      {product.phase}
                    </Badge>
                  </div>

                  <div className="space-y-2 mb-6">
                    {product.contents.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-white/60">
                        <span className={`w-1 h-1 rounded-full ${colors.text.replace("text", "bg")}`} />
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className={`rounded-lg p-3 ${colors.bg} border ${colors.border}`}>
                    <div className="flex justify-between text-xs text-white/40 mb-1">
                      <span>Pairs with</span>
                      <span>Retail</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">{product.pairs}</span>
                      <span className={`font-bold ${colors.text}`}>{product.price}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="text-center p-2 rounded bg-white/[0.03]">
                      <div className="text-xs text-white/40">COGS</div>
                      <div className="text-sm font-medium text-white/70">{product.cogs}</div>
                    </div>
                    <div className="text-center p-2 rounded bg-white/[0.03]">
                      <div className="text-xs text-white/40">Margin</div>
                      <div className={`text-sm font-bold ${colors.text}`}>{product.margin}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
