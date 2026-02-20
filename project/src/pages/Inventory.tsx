import { useEffect, useState } from 'react';
import { AlertTriangle, TrendingUp, Package, RefreshCw } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Product, Category } from '../types/database';

interface ProductWithCategory extends Product {
  category?: Category;
}

export default function Inventory() {
  const [products, setProducts] = useState<ProductWithCategory[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<'all' | 'low' | 'medium' | 'high'>('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        supabase.from('products').select('*').order('quantity', { ascending: true }),
        supabase.from('categories').select('*'),
      ]);

      const productsWithCategories = (productsRes.data || []).map((product) => ({
        ...product,
        category: (categoriesRes.data || []).find((cat) => cat.category_id === product.category_id),
      }));

      setProducts(productsWithCategories);
      setCategories(categoriesRes.data || []);
    } catch (error) {
      console.error('Error loading inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStock = async (productId: string, newQuantity: number) => {
    if (newQuantity < 0) return;

    try {
      const { error } = await supabase
        .from('products')
        .update({ quantity: newQuantity })
        .eq('product_id', productId);

      if (error) throw error;
      await loadData();
    } catch (error) {
      console.error('Error updating stock:', error);
    }
  };

  const getStockStatus = (quantity: number) => {
    if (quantity < 10) return { label: 'Low Stock', color: 'text-red-600', bgColor: 'bg-red-50', status: 'low' };
    if (quantity < 50) return { label: 'Medium Stock', color: 'text-orange-600', bgColor: 'bg-orange-50', status: 'medium' };
    return { label: 'In Stock', color: 'text-green-600', bgColor: 'bg-green-50', status: 'high' };
  };

  const filteredProducts = products.filter((product) => {
    if (filterStatus === 'all') return true;
    const status = getStockStatus(product.quantity).status;
    return status === filterStatus;
  });

  const stats = {
    total: products.length,
    lowStock: products.filter((p) => p.quantity < 10).length,
    mediumStock: products.filter((p) => p.quantity >= 10 && p.quantity < 50).length,
    inStock: products.filter((p) => p.quantity >= 50).length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
          <p className="text-gray-600 mt-1">Monitor and manage stock levels</p>
        </div>
        <button
          onClick={loadData}
          className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
        >
          <RefreshCw className="w-5 h-5" />
          <span>Refresh</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div
          onClick={() => setFilterStatus('all')}
          className={`bg-white rounded-2xl shadow-sm border p-6 cursor-pointer transition-all duration-300 hover:scale-105 ${
            filterStatus === 'all' ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-100'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Products</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-xl">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div
          onClick={() => setFilterStatus('low')}
          className={`bg-white rounded-2xl shadow-sm border p-6 cursor-pointer transition-all duration-300 hover:scale-105 ${
            filterStatus === 'low' ? 'border-red-500 ring-2 ring-red-200' : 'border-gray-100'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Low Stock</p>
              <p className="text-3xl font-bold text-red-600">{stats.lowStock}</p>
            </div>
            <div className="bg-red-100 p-3 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div
          onClick={() => setFilterStatus('medium')}
          className={`bg-white rounded-2xl shadow-sm border p-6 cursor-pointer transition-all duration-300 hover:scale-105 ${
            filterStatus === 'medium' ? 'border-orange-500 ring-2 ring-orange-200' : 'border-gray-100'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Medium Stock</p>
              <p className="text-3xl font-bold text-orange-600">{stats.mediumStock}</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-xl">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div
          onClick={() => setFilterStatus('high')}
          className={`bg-white rounded-2xl shadow-sm border p-6 cursor-pointer transition-all duration-300 hover:scale-105 ${
            filterStatus === 'high' ? 'border-green-500 ring-2 ring-green-200' : 'border-gray-100'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">In Stock</p>
              <p className="text-3xl font-bold text-green-600">{stats.inStock}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-xl">
              <Package className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {stats.lowStock > 0 && (
        <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl p-6">
          <div className="flex items-start space-x-4">
            <div className="bg-red-100 p-3 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Stock Alert</h3>
              <p className="text-gray-600">
                {stats.lowStock} product{stats.lowStock !== 1 ? 's' : ''} need immediate restocking. Review your low stock items below.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Current Stock
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Quick Update
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProducts.map((product) => {
                const stockStatus = getStockStatus(product.quantity);
                return (
                  <tr key={product.product_id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
                          <Package className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{product.product_name}</p>
                          <p className="text-sm text-gray-500">${product.price.toFixed(2)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                        {product.category?.category_name || 'Uncategorized'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-gray-900">{product.quantity}</span>
                        <span className="text-sm text-gray-500">units</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${stockStatus.bgColor} ${stockStatus.color}`}>
                        {stockStatus.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateStock(product.product_id, product.quantity - 1)}
                          className="px-3 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg font-medium transition-colors"
                        >
                          -1
                        </button>
                        <button
                          onClick={() => updateStock(product.product_id, product.quantity + 10)}
                          className="px-3 py-1 bg-green-50 hover:bg-green-100 text-green-600 rounded-lg font-medium transition-colors"
                        >
                          +10
                        </button>
                        <button
                          onClick={() => updateStock(product.product_id, product.quantity + 50)}
                          className="px-3 py-1 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg font-medium transition-colors"
                        >
                          +50
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">
                No products found
                {filterStatus !== 'all' && ` with ${filterStatus} stock status`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
