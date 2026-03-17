"use client";

import { useState } from "react";
import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";
import { componentsData as initialData, Component } from "@/data/componentsData";
import { FiDownload, FiShoppingCart, FiCpu, FiTag, FiBox } from "react-icons/fi";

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

    const exportToCSV = () => {
        const headers = ["Category", "Component", "Model", "Quantity", "Primary Function", "Unit Price (Tk)", "Total Price (Tk)"];
        const rows = components.map(c => [
            `"${c.category}"`,
            `"${c.name}"`,
            `"${c.model}"`,
            c.quantity,
            `"${c.function}"`,
            c.unitPrice,
            c.quantity * c.unitPrice
        ]);
        const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "Robox_Components_List.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Grouping components by category
    const categories = Array.from(new Set(components.map(c => c.category)));

    return (
        <>
            <PageHeader
                title="Components List"
                description="Comprehensive documentation of hardware and electronics utilized in the RoBox robotics project."
            />

            <div className="section container-custom space-y-16 pb-20">

                {/* 1. Overview Cards */}
                <section>
                    <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center gap-4">
                            <div className="h-10 w-2 bg-blue-600 dark:bg-cyan-500 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Hardware Modules</h2>
                        </div>
                        <button
                            onClick={exportToCSV}
                            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border-2 border-blue-600 dark:border-cyan-500 text-blue-600 dark:text-cyan-400 font-bold rounded-xl hover:bg-blue-600 hover:text-white dark:hover:bg-cyan-500 dark:hover:text-slate-900 transition-all duration-300 shadow-lg hover:shadow-cyan-500/20"
                        >
                            <FiDownload className="w-5 h-5" />
                            Export CSV
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {components.map((item) => (
                            <Card key={item.id} className="group hover:border-cyan-500/50 transition-all duration-300 flex flex-col p-0 overflow-hidden border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-2xl hover:-translate-y-2">
                                {/* Category Badge */}
                                <div className="absolute top-4 right-4 z-20">
                                    <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest bg-blue-600/10 text-blue-600 dark:bg-cyan-500/10 dark:text-cyan-400 rounded-full backdrop-blur-md border border-blue-600/20 dark:border-cyan-500/20 shadow-sm">
                                        {item.category}
                                    </span>
                                </div>

                                {/* Image Section */}
                                <div className="aspect-video w-full bg-gray-100 dark:bg-slate-800/50 flex items-center justify-center border-b border-gray-100 dark:border-slate-800 relative overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out z-0 opacity-80 group-hover:opacity-100"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = 'none';
                                        }}
                                    />

                                    <div className="z-10 text-gray-400 dark:text-slate-600 text-xs italic flex flex-col items-center group-hover:scale-110 transition-transform duration-500">
                                        <FiBox className="w-12 h-12 mb-2 opacity-30" />
                                        <span className="font-mono uppercase tracking-tighter opacity-20">[ Module View ]</span>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-900 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity z-10"></div>
                                </div>

                                {/* Content Section */}
                                <div className="p-6 flex flex-col flex-grow relative">
                                    <div className="mb-4">
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                                            {item.name}
                                        </h3>
                                        <div className="flex items-center gap-2 text-xs font-mono text-gray-500 dark:text-gray-400">
                                            <FiTag className="w-3 h-3" />
                                            {item.model}
                                        </div>
                                    </div>

                                    <div className="mt-auto">
                                        <div className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-xl border border-gray-200/50 dark:border-white/5 group-hover:border-cyan-500/20 transition-colors">
                                            <h4 className="text-[10px] font-extrabold text-blue-600 dark:text-cyan-500 uppercase tracking-[2px] mb-2 flex items-center gap-2">
                                                <FiCpu className="w-3 h-3" />
                                                Primary Function
                                            </h4>
                                            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                                                {item.function}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* 2. Detailed Price & Specification Table */}
                <section>
                    <div className="flex items-center gap-4 mb-8">
                        <div className="h-10 w-2 bg-blue-600 dark:bg-cyan-500 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Bill of Materials (BOM) & Budgeting</h2>
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden backdrop-blur-sm">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-800 border-collapse">
                                <thead className="bg-slate-900 text-white">
                                    <tr>
                                        <th className="px-6 py-5 text-left text-[11px] font-black uppercase tracking-[3px] opacity-70">Category</th>
                                        <th className="px-6 py-5 text-left text-[11px] font-black uppercase tracking-[3px] opacity-70">Component</th>
                                        <th className="px-6 py-5 text-left text-[11px] font-black uppercase tracking-[3px] opacity-70">Model / Example</th>
                                        <th className="px-6 py-5 text-center text-[11px] font-black uppercase tracking-[3px] opacity-70 w-32">Qty</th>
                                        <th className="px-6 py-5 text-left text-[11px] font-black uppercase tracking-[3px] opacity-70">Function</th>
                                        <th className="px-6 py-5 text-center text-[11px] font-black uppercase tracking-[3px] opacity-70 w-40">Unit Price (Tk)</th>
                                        <th className="px-6 py-5 text-right text-[11px] font-black uppercase tracking-[3px] opacity-70 w-40">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                                    {components.map((item) => (
                                        <tr key={item.id} className="hover:bg-blue-50/30 dark:hover:bg-cyan-500/5 transition-all duration-200 group">
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-slate-400 rounded-md">
                                                    {item.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-lg overflow-hidden border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 shrink-0">
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            className="w-full h-full object-cover"
                                                            onError={(e) => {
                                                                (e.target as HTMLImageElement).src = "https://via.placeholder.com/40?text=Module";
                                                            }}
                                                        />
                                                    </div>
                                                    <span className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                                                        {item.name}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-[12px] font-mono text-gray-500 dark:text-gray-400">{item.model}</span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <div className="inline-flex items-center justify-center p-1 bg-gray-100 dark:bg-slate-800 rounded-lg">
                                                    <input
                                                        type="number"
                                                        value={item.quantity}
                                                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
                                                        className="w-12 bg-transparent text-center text-sm font-bold text-gray-900 dark:text-white outline-none focus:text-blue-600 dark:focus:text-cyan-400"
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-[12px] text-gray-600 dark:text-gray-400 max-w-[200px] truncate group-hover:whitespace-normal group-hover:overflow-visible transition-all duration-300" title={item.function}>
                                                    {item.function}
                                                </p>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <div className="inline-flex items-center justify-center px-2 py-1 bg-gray-100 dark:bg-slate-800 rounded-lg border border-transparent focus-within:border-cyan-500/50 transition-all">
                                                    <span className="text-[10px] font-bold text-gray-400 mr-1">৳</span>
                                                    <input
                                                        type="number"
                                                        value={item.unitPrice}
                                                        onChange={(e) => updatePrice(item.id, parseInt(e.target.value) || 0)}
                                                        className="w-20 bg-transparent text-center text-sm font-bold text-gray-900 dark:text-white outline-none"
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <span className="text-sm font-black text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400">
                                                    ৳ {(item.quantity * item.unitPrice).toLocaleString()}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot className="bg-slate-900 text-white relative">
                                    <tr>
                                        <td colSpan={6} className="px-6 py-8 text-right text-sm font-black uppercase tracking-[4px] opacity-70">
                                            Estimated Net Investment:
                                        </td>
                                        <td className="px-6 py-8 text-right whitespace-nowrap">
                                            <div className="flex flex-col items-end">
                                                <span className="text-3xl font-black text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]">
                                                    ৳ {grandTotal.toLocaleString()}
                                                </span>
                                                <span className="text-[10px] uppercase tracking-widest opacity-40 mt-1">Total Project Cost</span>
                                            </div>
                                        </td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-blue-50/50 dark:bg-cyan-950/20 border border-blue-100 dark:border-cyan-900/50 rounded-2xl">
                        <div className="flex items-start gap-3">
                            <FiShoppingCart className="w-5 h-5 text-blue-600 dark:text-cyan-400 mt-0.5" />
                            <div>
                                <h4 className="text-sm font-bold text-gray-900 dark:text-white">Procurement Strategy</h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                                    Prices are verified estimates sourced from local robotics ecosystems (RoboticsBD, TechShopBD) and international marketplaces.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 shrink-0">
                            <div className="text-right hidden sm:block">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Last Updated</p>
                                <p className="text-[12px] font-mono text-gray-600 dark:text-gray-300">March 2026</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
