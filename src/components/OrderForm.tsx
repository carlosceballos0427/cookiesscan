import React, { useState } from 'react';

export default function OrderForm() {
    const [formData, setFormData] = useState({
        dogName: '',
        weight: '',
        allergies: '',
        order: '',
        whatsapp: '' // Customer's number (optional for validation, mostly for record)
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Placeholder for Google Apps Script URL
        const GAS_URL = 'https://script.google.com/macros/s/AKfycbyKw29bDPkl6MzWd0Gv6FpnX_j_Z8ZEFJoClDY7Qf2iTFbmFBjHiJ9LXsWKp6CfmTlgWw/exec';
        // Placeholder for Business WhatsApp Number (57 for Colombia)
        const BUSINESS_PHONE = '573000000000';

        // 1. Send data to Google Sheet via GAS
        try {
            await fetch(GAS_URL, {
                method: 'POST',
                mode: 'no-cors', // Essential for Google Apps Script Web Apps
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            console.log("Data sent to Google Sheets");
        } catch (error) {
            console.error("Error saving data", error);
            // Continue flow even if Sheet fails to ensure user reaches WhatsApp
        }

        // 2. Format WhatsApp Message
        const message =
            `Hola *Cookiescan*! 🐶 Quiero hacer un pedido:

🐾 *Perro:* ${formData.dogName}
⚖️ *Peso:* ${formData.weight}
⚠️ *Alergias:* ${formData.allergies || 'Ninguna'}
📱 *Mi WhatsApp:* ${formData.whatsapp}

🛒 *Pedido:* 
${formData.order}`;

        const whatsappUrl = `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(message)}`;

        // Fake delay for UX
        setTimeout(() => {
            setLoading(false);
            window.location.href = whatsappUrl;
        }, 1500);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl max-w-lg mx-auto space-y-5 border-t-4 border-brand-orange">
            <h3 className="text-2xl font-serif font-bold text-center text-brand-dark mb-6">Haz tu Pedido Personalizado</h3>

            <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Nombre de tu Peludo</label>
                <input
                    type="text"
                    name="dogName"
                    required
                    placeholder="Ej: Max"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                    onChange={handleChange}
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Peso (kg)</label>
                    <input
                        type="text"
                        name="weight"
                        placeholder="Ej: 15kg"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                        onChange={handleChange}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Tu WhatsApp</label>
                    <input
                        type="tel"
                        name="whatsapp"
                        required
                        placeholder="300 000 0000"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Alergias o Restricciones</label>
                <input
                    type="text"
                    name="allergies"
                    placeholder="Ej: Pollo, Granos..."
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                    onChange={handleChange}
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Detalle del Pedido</label>
                <textarea
                    name="order"
                    required
                    placeholder="Ej: 2 Bolsas de Snacks de Hígado, 1 Paquete de Dieta BARF..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all resize-none"
                    onChange={handleChange}
                ></textarea>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-brand-orange text-white font-bold py-4 rounded-xl shadow-lg hover:bg-orange-600 active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
            >
                {loading ? (
                    <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Enviando a WhatsApp...
                    </span>
                ) : (
                    "Enviar Pedido"
                )}
            </button>
            <p className="text-xs text-center text-gray-500 mt-2">
                Te redirigiremos a WhatsApp para confirmar el total y el pago.
            </p>
        </form>
    );
}
