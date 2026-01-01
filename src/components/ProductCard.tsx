import React from 'react';

interface ProductCardProps {
    name: string;
    price: string;
    description: string;
    image: string;
}

export default function ProductCard({ name, price, description, image }: ProductCardProps) {
    return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
            <div className="h-48 overflow-hidden bg-gray-100 relative group">
                <img 
                    src={image} 
                    alt={name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute top-0 right-0 m-3 bg-brand-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                    {price}
                </div>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-brand-dark mb-2">{name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2 h-10">{description}</p>
                <button className="w-full bg-brand-beige border border-brand-orange text-brand-orange font-bold py-2 rounded-xl hover:bg-brand-orange hover:text-white transition-colors">
                    Añadir al Carrito
                </button>
            </div>
        </div>
    );
}
