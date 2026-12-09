import { motion } from 'motion/react';
import { Heart, ShoppingCart, Zap, RefreshCw, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Product } from '../lib/products';
import { HealthScore } from './HealthScore';

interface ProductCardProps {
  product: Product;
  index: number;
  featured?: boolean;
}

export function ProductCard({ product, index, featured = false }: ProductCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={() => navigate(`/product/${product.id}`)}
      className={`
        group relative cursor-pointer
        ${featured ? 'col-span-2 row-span-2' : ''}
      `}
    >
      {/* Floating Glass Card */}
      <div className="relative h-full bg-gradient-to-br from-white to-gray-50/50 rounded-3xl border border-gray-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-sm overflow-hidden transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1">
        
        {/* Grade Badge - Top Right */}
        <div className="absolute top-3 right-3 z-10">
          <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
            <span>Grade {product.grade}</span>
          </div>
        </div>

        {/* Refurbished Badge - Below Grade */}
        <div className="absolute top-12 right-3 z-10">
          <div className="bg-white/95 backdrop-blur-sm text-emerald-600 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 border border-emerald-200">
            <RefreshCw size={10} />
            <span>مُجدد</span>
          </div>
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            // Add to wishlist logic
          }}
          className="absolute top-3 left-3 z-10 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-red-500 hover:bg-white transition-all duration-300"
        >
          <Heart size={18} />
        </button>

        {/* Product Image */}
        <div className={`relative ${featured ? 'h-72' : 'h-48'} overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100`}>
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Condition Badge */}
          <div className="absolute bottom-3 right-3">
            <div className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700 border border-gray-200/50">
              {product.condition}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Brand & Model */}
          <div>
            <div className="text-xs text-gray-500 font-medium mb-0.5">{product.brand}</div>
            <h3 className="text-base font-bold text-gray-900 line-clamp-1">{product.name}</h3>
            <div className="text-xs text-gray-600 mt-0.5">{product.storage} • {product.ram}</div>
          </div>

          {/* Health Scores */}
          {featured && (
            <div className="flex items-center justify-around py-3 bg-gray-50/50 rounded-2xl border border-gray-100">
              <HealthScore score={product.healthScore.battery} label="البطارية" size="sm" />
              <div className="w-px h-12 bg-gray-200" />
              <HealthScore score={product.healthScore.screen} label="الشاشة" size="sm" />
            </div>
          )}

          {/* Overall Health - Compact for small cards */}
          {!featured && (
            <div className="flex items-center gap-2 py-2 px-3 bg-gray-50/50 rounded-xl border border-gray-100">
              <div className="flex-shrink-0">
                <div className="relative w-10 h-10">
                  <svg className="transform -rotate-90 w-full h-full">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="16"
                      className="stroke-gray-200"
                      strokeWidth="3"
                      fill="none"
                    />
                    <circle
                      cx="50%"
                      cy="50%"
                      r="16"
                      className="stroke-cyan-500"
                      strokeWidth="3"
                      strokeDasharray={2 * Math.PI * 16}
                      strokeDashoffset={2 * Math.PI * 16 - (product.healthScore.overall / 100) * 2 * Math.PI * 16}
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-gray-900">
                      {product.healthScore.overall}%
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] text-gray-500">الحالة العامة</div>
                <div className="text-xs font-semibold text-gray-900">ممتاز جداً</div>
              </div>
            </div>
          )}

          {/* Price & CTA */}
          <div className="flex items-center justify-between gap-2 pt-2">
            <div>
              <div className="text-xs text-gray-400 line-through">{product.originalPrice} ر.س</div>
              <div className="text-lg font-bold text-gray-900">{product.price} ر.س</div>
            </div>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                // Add to cart logic
              }}
              className="flex-shrink-0 bg-gradient-to-br from-cyan-500 to-cyan-600 text-white p-2.5 rounded-xl hover:from-cyan-600 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-cyan-500/30"
            >
              <ShoppingCart size={18} />
            </button>
          </div>

          {/* Warranty */}
          {featured && (
            <div className="text-xs text-gray-500 text-center pt-2 border-t border-gray-100">
              {product.warranty} • شحن مجاني
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}