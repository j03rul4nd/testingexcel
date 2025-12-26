import { useState, useMemo } from 'react';
import { Download, Plus, Trash2, Search, DollarSign, TrendingUp, Package, Truck, AlertCircle } from 'lucide-react';

// Define el tipo del producto
type Producto = {
  id: number;
  nombre: string;
  inventario: number;
  variantes: number;
  precioCompra: number;
  precioVenta: number;
  envioEstandar: number;
  envioRapido: number;
  tipoEnvio: 'estandar' | 'rapido' | string;
  comisionBuckydrop: number;
  tasaCambio: number;
  categoria: string;
  proveedor: string;
  estado: string;
  pesoEstimado: number;
};
const DropshippingCalculator = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      nombre: "MOCHILA de esquí COPOZZ de hombro",
      inventario: 483,
      variantes: 3,
      precioCompra: 463.50,
      precioVenta: 0,
      envioEstandar: 60.40, // Yuntu ropa incluye impuestos
      envioRapido: 265.00, // Paquete España
      tipoEnvio: 'estandar', // 'estandar' o 'rapido'
      comisionBuckydrop: 5, // % del precio compra
      tasaCambio: 0.1286,
      categoria: "Mochilas y Bolsas",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 500 // gramos
    },
    {
      id: 2,
      nombre: "Separación húmeda y seca: mochila snowboard",
      inventario: 22045,
      variantes: 17,
      precioCompra: 235.00,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Mochilas y Bolsas",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 400
    },
    {
      id: 3,
      nombre: "Nueva bolsa de snowboard con ruedas",
      inventario: 56,
      variantes: 1,
      precioCompra: 375.00,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Mochilas y Bolsas",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 800
    },
    {
      id: 4,
      nombre: "Pantalones esquí Bingdu 2025",
      inventario: 73605,
      variantes: 15,
      precioCompra: 49.00,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Pantalones",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 500
    },
    {
      id: 5,
      nombre: "Pantalones esquí snowboard mujer impermeables",
      inventario: 4845,
      variantes: 55,
      precioCompra: 420.00,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Pantalones",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 600
    },
    {
      id: 6,
      nombre: "Conjunto chaqueta y pantalones Xueyi Pie",
      inventario: 33,
      variantes: 5,
      precioCompra: 918.47,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Conjuntos",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 1200
    },
    {
      id: 7,
      nombre: "Xueyipai Cargo pantalones esquí mujer 2025",
      inventario: 991,
      variantes: 16,
      precioCompra: 467.64,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Pantalones",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 550
    },
    {
      id: 8,
      nombre: "SEARIPE pantalones snowboard holgados",
      inventario: 40,
      variantes: 10,
      precioCompra: 467.40,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Pantalones",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 550
    },
    {
      id: 9,
      nombre: "Traje esquí Xueyi 3L impermeable",
      inventario: 521,
      variantes: 75,
      precioCompra: 816.08,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Conjuntos",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 1000
    },
    {
      id: 10,
      nombre: "Nowinsnow chaleco aislamiento esquí",
      inventario: 87,
      variantes: 20,
      precioCompra: 819.37,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Chaquetas y Chalecos",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 400
    },
    {
      id: 11,
      nombre: "Nowinsnow pantalones esquí 3L marrones",
      inventario: 14,
      variantes: 20,
      precioCompra: 1334.66,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Pantalones",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 600
    },
    {
      id: 12,
      nombre: "Conjunto monos nieve NIS reflectantes",
      inventario: 57,
      variantes: 32,
      precioCompra: 930.11,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Conjuntos",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 1100
    },
    {
      id: 13,
      nombre: "NowinSnow mono snowboard rosa mujer 3L",
      inventario: 99,
      variantes: 40,
      precioCompra: 1111.75,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Monos",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 900
    },
    {
      id: 14,
      nombre: "NOWinsnow camiseta snowboard impermeable",
      inventario: 84,
      variantes: 35,
      precioCompra: 1227.79,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Camisetas",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 700
    },
    {
      id: 15,
      nombre: "NowinSnow mono esquí 3L capucha roja",
      inventario: 47,
      variantes: 30,
      precioCompra: 1329.02,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Monos",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 950
    },
    {
      id: 16,
      nombre: "Mono camuflaje impermeable forro polar",
      inventario: 14964,
      variantes: 30,
      precioCompra: 163.00,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Monos",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 800
    },
    {
      id: 17,
      nombre: "Orejas conejo decoración casco",
      inventario: 308296,
      variantes: 31,
      precioCompra: 11.20,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Accesorios Casco",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 50
    },
    {
      id: 18,
      nombre: "Hiskier funda casco esquí peluche",
      inventario: 1248,
      variantes: 15,
      precioCompra: 89.28,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Sombreros de invierno",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 100
    },
    {
      id: 19,
      nombre: "Pasamontañas Tussiwarriors",
      inventario: 46662,
      variantes: 7,
      precioCompra: 50.00,
      precioVenta: 0,
      envioEstandar: 60.40,
      envioRapido: 265.00,
      tipoEnvio: 'estandar',
      comisionBuckydrop: 5,
      tasaCambio: 0.1286,
      categoria: "Accesorios",
      proveedor: "Taobao",
      estado: "Activo",
      pesoEstimado: 80
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategoria, setFilterCategoria] = useState('');
  const [mostrarCompetencia, setMostrarCompetencia] = useState(false);

  const categorias = [...new Set(products.map(p => p.categoria))].sort();

  const calcularCostesEUR = (producto: Producto) => {
    const precioCompraEUR = producto.precioCompra * producto.tasaCambio;
    const envioSeleccionado = producto.tipoEnvio === 'rapido' ? producto.envioRapido : producto.envioEstandar;
    const envioEUR = envioSeleccionado * producto.tasaCambio;
    const comisionEUR = (producto.precioCompra * producto.comisionBuckydrop / 100) * producto.tasaCambio;
    
    return {
      precioCompraEUR,
      envioEUR,
      comisionEUR,
      costeTotal: precioCompraEUR + envioEUR + comisionEUR
    };
  };

  const calcularMargen = (producto: Producto) => {
    const { costeTotal } = calcularCostesEUR(producto);
    const precioVenta = producto.precioVenta;
    
    if (precioVenta === 0) return { margenBruto: 0, margenPorcentaje: 0, roi: 0 };
    
    const margenBruto = precioVenta - costeTotal;
    const margenPorcentaje = (margenBruto / precioVenta) * 100;
    const roi = (margenBruto / costeTotal) * 100;
    
    return { margenBruto, margenPorcentaje, roi };
  };

  const sugerirPrecio = (producto: Producto, margenObjetivo = 100) => {
    const { costeTotal } = calcularCostesEUR(producto);
    // Margen objetivo 100% = duplicar precio (2x)
    // Margen objetivo 150% = 2.5x
    const multiplicador = 1 + (margenObjetivo / 100);
    return (costeTotal * multiplicador).toFixed(2);
  };

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchSearch = p.nombre.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategoria = !filterCategoria || p.categoria === filterCategoria;
      return matchSearch && matchCategoria;
    });
  }, [products, searchTerm, filterCategoria]);

  const updateProduct = (id: number, field: keyof Producto, value: string | number) => {
    setProducts(products.map(p => {
      if (p.id !== id) return p;
      
      if (field === 'tipoEnvio') {
        return { ...p, [field]: value as 'estandar' | 'rapido' };
      }
      
      return { ...p, [field]: parseFloat(value as string) || 0 };
    }));
  }; 

  const aplicarPrecioSugerido = (id: number, margen: number) => {
    const producto = products.find(p => p.id === id);
    if (producto) {
    const precioSugerido = sugerirPrecio(producto, margen);
      updateProduct(id, 'precioVenta', precioSugerido);
    }
  };

  const exportToCSV = () => {
    const headers = [
      'ID', 'Nombre Producto', 'Categoría', 'Proveedor', 'Estado',
      'Inventario', 'Variantes', 'Peso (g)',
      'Precio Compra (CNY)', 'Envío Estándar (CNY)', 'Envío Rápido (CNY)',
      'Comisión %', 'Tipo Envío', 'Tasa Cambio',
      'Precio Compra (EUR)', 'Envío (EUR)', 'Comisión (EUR)', 'Coste Total (EUR)', 
      'Precio Venta (EUR)', 'Margen Bruto (EUR)', 'Margen %', 'ROI %',
      'Precio Sugerido 2x', 'Precio Sugerido 2.5x', 'Precio Sugerido 3x'
    ];

    const rows = products.map(p => {
      const costes = calcularCostesEUR(p);
      const margen = calcularMargen(p);
      
      return [
        p.id,
        p.nombre,
        p.categoria,
        p.proveedor,
        p.estado,
        p.inventario,
        p.variantes,
        p.pesoEstimado,
        p.precioCompra.toFixed(2),
        p.envioEstandar.toFixed(2),
        p.envioRapido.toFixed(2),
        p.comisionBuckydrop,
        p.tipoEnvio,
        p.tasaCambio.toFixed(4),
        costes.precioCompraEUR.toFixed(2),
        costes.envioEUR.toFixed(2),
        costes.comisionEUR.toFixed(2),
        costes.costeTotal.toFixed(2),
        p.precioVenta.toFixed(2),
        margen.margenBruto.toFixed(2),
        margen.margenPorcentaje.toFixed(2),
        margen.roi.toFixed(2),
        sugerirPrecio(p, 100),
        sugerirPrecio(p, 150),
        sugerirPrecio(p, 200)
      ];
    });

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `dropshipping_productos_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const totalStats = useMemo(() => {
    const totales = products.reduce((acc, p) => {
      const costes = calcularCostesEUR(p);
      const margen = calcularMargen(p);
      
      return {
        costeTotal: acc.costeTotal + costes.costeTotal,
        ventaTotal: acc.ventaTotal + p.precioVenta,
        margenTotal: acc.margenTotal + margen.margenBruto,
        productos: acc.productos + 1
      };
    }, { costeTotal: 0, ventaTotal: 0, margenTotal: 0, productos: 0 });

    return {
      ...totales,
      roiPromedio: totales.costeTotal > 0 ? (totales.margenTotal / totales.costeTotal) * 100 : 0
    };
  }, [products]);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                📊 Calculadora Dropshipping PRO
              </h1>
              <p className="text-slate-600">Shopify + Buckydrop + Taobao | Datos Reales</p>
            </div>
            <button
              onClick={exportToCSV}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <Download size={20} />
              Exportar Excel (CSV)
            </button>
          </div>

          {/* Alert Envío */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
            <div className="flex items-start">
              <Truck className="text-blue-500 mr-3 mt-0.5" size={20} />
              <div>
                <h3 className="font-semibold text-blue-900">✅ Datos de envío actualizados</h3>
                <p className="text-sm text-blue-700 mt-1">
                  <strong>Estándar:</strong> 60.40 CNY (7.77€) • 14-21 días • Impuestos incluidos<br/>
                  <strong>Rápido:</strong> 265 CNY (34.07€) • 10-17 días • Impuestos incluidos
                </p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-blue-600 mb-2">
                <Package size={20} />
                <span className="font-semibold">Productos</span>
              </div>
              <p className="text-2xl font-bold text-blue-900">{totalStats.productos}</p>
            </div>
            
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-purple-600 mb-2">
                <DollarSign size={20} />
                <span className="font-semibold">Coste Total</span>
              </div>
              <p className="text-2xl font-bold text-purple-900">
                €{totalStats.costeTotal.toFixed(2)}
              </p>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-green-600 mb-2">
                <TrendingUp size={20} />
                <span className="font-semibold">Margen Total</span>
              </div>
              <p className="text-2xl font-bold text-green-900">
                €{totalStats.margenTotal.toFixed(2)}
              </p>
            </div>
            
            <div className="bg-orange-50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-orange-600 mb-2">
                <TrendingUp size={20} />
                <span className="font-semibold">ROI Promedio</span>
              </div>
              <p className="text-2xl font-bold text-orange-900">
                {totalStats.roiPromedio.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-xl p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                🔍 Buscar Producto
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nombre..."
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                🏷️ Filtrar por Categoría
              </label>
              <select
                value={filterCategoria}
                onChange={(e) => setFilterCategoria(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Todas las categorías</option>
                {categorias.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                💡 Vista
              </label>
              <button
                onClick={() => setMostrarCompetencia(!mostrarCompetencia)}
                className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
                  mostrarCompetencia 
                    ? 'bg-green-600 text-white' 
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {mostrarCompetencia ? '✅ Modo Competencia' : 'Modo Normal'}
              </button>
            </div>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold">Producto</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold">Categoría</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold">Stock</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold">Peso</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold">Compra (CNY)</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold">Tipo Envío</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold">Coste Total (€)</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold">Venta (€)</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold">Sugerir Precio</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold">Margen (€)</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold">ROI %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredProducts.map((producto) => {
                  const costes = calcularCostesEUR(producto);
                  const margen = calcularMargen(producto);
                  
                  return (
                    <tr key={producto.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="max-w-xs">
                          <p className="font-medium text-slate-900 text-xs leading-tight">{producto.nombre}</p>
                          <p className="text-xs text-slate-500">{producto.variantes} variantes</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {producto.categoria}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center text-xs text-slate-700">
                        {producto.inventario.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-center text-xs text-slate-600">
                        {producto.pesoEstimado}g
                      </td>
                      <td className="px-4 py-3 text-right text-xs text-slate-700">
                        ¥{producto.precioCompra.toFixed(2)}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={producto.tipoEnvio}
                          onChange={(e) => updateProduct(producto.id, 'tipoEnvio', e.target.value)}
                          className="w-24 px-2 py-1 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-blue-500"
                        >
                          <option value="estandar">📦 Estándar</option>
                          <option value="rapido">⚡ Rápido</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="font-semibold text-slate-900 text-sm">
                          €{costes.costeTotal.toFixed(2)}
                        </span>
                        <p className="text-xs text-slate-500">
                          {producto.tipoEnvio === 'rapido' ? '⚡ +34€' : '📦 +7.77€'}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          value={producto.precioVenta}
                          onChange={(e) => updateProduct(producto.id, 'precioVenta', e.target.value)}
                          className="w-24 px-2 py-1 text-right text-sm border border-slate-300 rounded focus:ring-1 focus:ring-green-500"
                          step="0.01"
                          placeholder="0.00"
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex gap-1 justify-center">
                          <button
                            onClick={() => aplicarPrecioSugerido(producto.id, 100)}
                            className="px-2 py-1 text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 rounded transition-colors"
                            title="Margen 100% (2x)"
                          >
                            2x
                          </button>
                          <button
                            onClick={() => aplicarPrecioSugerido(producto.id, 150)}
                            className="px-2 py-1 text-xs bg-green-100 hover:bg-green-200 text-green-700 rounded transition-colors"
                            title="Margen 150% (2.5x)"
                          >
                            2.5x
                          </button>
                          <button
                            onClick={() => aplicarPrecioSugerido(producto.id, 200)}
                            className="px-2 py-1 text-xs bg-purple-100 hover:bg-purple-200 text-purple-700 rounded transition-colors"
                            title="Margen 200% (3x)"
                          >
                            3x
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className={`font-semibold text-sm ${margen.margenBruto > 0 ? 'text-green-600' : 'text-slate-400'}`}>
                          €{margen.margenBruto.toFixed(2)}
                        </span>
                        <p className="text-xs text-slate-500">
                          {margen.margenPorcentaje.toFixed(0)}%
                        </p>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          margen.roi > 150 ? 'bg-green-100 text-green-800' :
                          margen.roi > 100 ? 'bg-blue-100 text-blue-800' :
                          margen.roi > 50 ? 'bg-yellow-100 text-yellow-800' :
                          margen.roi > 0 ? 'bg-orange-100 text-orange-800' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {margen.roi.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Competitor Analysis */}
        {mostrarCompetencia && (
          <div className="mt-6 bg-white rounded-lg shadow-xl p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">🎯 Análisis de Competencia</h2>
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
              <div className="flex items-start">
                <AlertCircle className="text-yellow-500 mr-3 mt-0.5" size={20} />
                <div>
                  <h3 className="font-semibold text-yellow-900">Próximamente: Análisis de mercado</h3>
                  <p className="text-sm text-yellow-700 mt-1">
                    Esta función te permitirá comparar tus precios con los de la competencia en tiempo real.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-3 text-lg">📝 Guía de uso rápida:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ul className="text-sm text-blue-800 space-y-2">
              <li className="flex items-start">
                <span className="mr-2">✅</span>
                <span><strong>Tipo de envío</strong>: Elige estándar (7.77€) o rápido (34.07€)</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✅</span>
                <span><strong>Precio de venta</strong>: Ingresa tu precio o usa los botones 2x, 2.5x, 3x</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✅</span>
                <span><strong>Margen recomendado</strong>: Mínimo 100% (2x) para rentabilidad</span>
              </li>
            </ul>
            <ul className="text-sm text-blue-800 space-y-2">
              <li className="flex items-start">
                <span className="mr-2">📊</span>
                <span><strong>ROI</strong>: Retorno sobre inversión (margen/coste)</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">📊</span>
                <span><strong>Margen %</strong>: Porcentaje de beneficio sobre venta</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">💾</span>
                <span><strong>Exportar</strong>: Descarga CSV con todos los datos calculados</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DropshippingCalculator;