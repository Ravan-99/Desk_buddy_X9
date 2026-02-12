"use client";

import { useState } from "react";
import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";
import { componentsData as initialData, Component } from "@/data/componentsData";

export default function ComponentsListPage() {
    const [components, setComponents] = useState<Component[]>(initialData);

    const updateQuantity = (id: string, quantity: number) => {
        setComponents(prev => prev.map(c =>
            c.id === id ? { ...c, quantity: Math.max(0, quantity) } : c
        ));
    };

    const updatePrice = (id: string, price: number) => {
        setComponents(prev => prev.map(c =>
            c.id === id ? { ...c, unitPrice: Math.max(0, price) } : c
        ));
    };

    const grandTotal = components.reduce((sum, c) => sum + (c.quantity * c.unitPrice), 0);

    return (
        <>
            <PageHeader
                title="Components List"
                description="Comprehensive documentation of hardware and electronics utilized in the RoBox project."
            />

            <div className="section container-custom space-y-12 pb-20">

                {/* 1. Hardware & Equipment Section */}
                <section>
                    <div className="flex items-center gap-4 mb-8">
                        <div className="h-8 w-2 bg-blue-600 dark:bg-cyan-500 rounded-full"></div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Hardware & Equipment</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {components.map((item) => (
                            <Card key={item.id} className="group hover:border-cyan-500/50 transition-all duration-300 flex flex-col p-0 overflow-hidden border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:-translate-y-1">
                                {/* Category Badge */}
                                <div className="absolute top-4 right-4 z-10">
                                    <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest bg-blue-600/10 text-blue-600 dark:bg-cyan-500/10 dark:text-cyan-400 rounded-full backdrop-blur-md border border-blue-600/20 dark:border-cyan-500/20">
                                        {item.category}
                                    </span>
                                </div>

                                {/* Image Section */}
                                <div className="aspect-video w-full bg-gray-50 dark:bg-slate-800/50 flex items-center justify-center border-b border-gray-100 dark:border-slate-800 relative overflow-hidden">
                                    {/* Component Image with Fallback */}
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out z-0"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = 'none';
                                        }}
                                    />

                                    <div className="z-10 text-gray-300 dark:text-slate-700 text-xs italic flex flex-col items-center group-hover:scale-110 transition-transform duration-500">
                                        <svg className="w-12 h-12 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                                        </svg>
                                        <span className="font-mono uppercase tracking-tighter opacity-30">[ Hardware Snapshot ]</span>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-900 to-transparent opacity-0 group-hover:opacity-40 transition-opacity z-10"></div>
                                </div>

                                {/* Content Section */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="mb-4">
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                                            {item.name}
                                        </h3>
                                        <p className="text-sm font-mono text-gray-500 dark:text-gray-400">
                                            Model: {item.model}
                                        </p>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="p-4 bg-gray-50 dark:bg-slate-800/30 rounded-xl border border-gray-100 dark:border-white/5">
                                            <h4 className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                                                <span className="w-1 h-1 bg-current rounded-full"></span>
                                                Primary Function
                                            </h4>
                                            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                                {item.function}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* 3. Price & Cost Calculation */}
                <section>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-8 w-2 bg-blue-600 dark:bg-cyan-500 rounded-full"></div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Project Budget & Costings</h2>
                    </div>
                    <Card className="overflow-hidden p-0">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                                <thead className="bg-slate-900 text-white">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">Component Name</th>
                                        <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider w-32">Quantity</th>
                                        <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider w-40">Unit Price (Tk)</th>
                                        <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider w-40">Total Price</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white dark:bg-slate-900 divide-y divide-gray-200 dark:divide-slate-800">
                                    {components.map((item) => (
                                        <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                                                {item.name}
                                                <span className="block text-xs text-gray-400 font-normal">{item.model}</span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <input
                                                    type="number"
                                                    value={item.quantity}
                                                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
                                                    className="w-20 px-2 py-1 text-center text-sm border border-gray-300 dark:border-slate-700 rounded-md bg-transparent focus:ring-2 focus:ring-cyan-500 outline-none"
                                                />
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <input
                                                    type="number"
                                                    value={item.unitPrice}
                                                    onChange={(e) => updatePrice(item.id, parseInt(e.target.value) || 0)}
                                                    className="w-32 px-2 py-1 text-center text-sm border border-gray-300 dark:border-slate-700 rounded-md bg-transparent focus:ring-2 focus:ring-cyan-500 outline-none"
                                                />
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold text-gray-900 dark:text-white">
                                                ৳ {(item.quantity * item.unitPrice).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot className="bg-blue-50 dark:bg-cyan-900/20">
                                    <tr>
                                        <td colSpan={3} className="px-6 py-6 text-right text-lg font-black text-gray-900 dark:text-white uppercase tracking-wider">
                                            Grand Total Project Cost:
                                        </td>
                                        <td className="px-6 py-6 text-right text-2xl font-black text-blue-600 dark:text-cyan-400">
                                            ৳ {grandTotal.toLocaleString()}
                                        </td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </Card>
                    <p className="mt-4 text-xs text-gray-500 dark:text-gray-400 italic">
                        * Prices are approximate based on current market rates at RoboticsBD and related suppliers.
                    </p>
                </section>
            </div>
        </>
    );
}
