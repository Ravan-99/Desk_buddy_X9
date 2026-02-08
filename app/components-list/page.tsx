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

                {/* 1. Academic Component Table */}
                <section>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-8 w-2 bg-blue-600 dark:bg-cyan-500 rounded-full"></div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Technical Specifications</h2>
                    </div>
                    <Card className="overflow-hidden p-0">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                                <thead className="bg-gray-50 dark:bg-slate-800">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Component</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Model / Example</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Primary Function</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white dark:bg-slate-900 divide-y divide-gray-200 dark:divide-slate-800">
                                    {components.map((item) => (
                                        <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-blue-600 dark:text-cyan-400">{item.category}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{item.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{item.model}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300 max-w-xs md:max-w-md">{item.function}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </section>

                {/* 2. Component Visual Section */}
                <section>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-8 w-2 bg-blue-600 dark:bg-cyan-500 rounded-full"></div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Visual Reference</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {components.map((item) => (
                            <Card key={item.id} className="group hover:border-cyan-500/50 transition-all duration-300 flex flex-col items-center text-center p-6">
                                <div className="w-32 h-32 bg-gray-100 dark:bg-slate-800 rounded-2xl mb-4 flex items-center justify-center overflow-hidden border border-gray-200 dark:border-slate-700 group-hover:scale-105 transition-transform">
                                    <div className="text-gray-400 text-xs italic p-4">
                                        {/* Placeholder for images as we don't have actual files */}
                                        <span className="block font-bold mb-1">[IMG]</span>
                                        {item.name}
                                    </div>
                                </div>
                                <h3 className="font-bold text-gray-900 dark:text-white mb-1">{item.name}</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{item.model}</p>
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
