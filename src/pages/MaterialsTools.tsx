import { useState } from 'react';
import { useAppStore } from '@/store';
import Card, { CardBody, CardHeader } from '@/components/Card';
import Button from '@/components/Button';
import { Package, Wrench, AlertTriangle, Calendar, Plus, RefreshCw, Edit2 } from 'lucide-react';

export default function MaterialsTools() {
  const materials = useAppStore((s) => s.materials);
  const tools = useAppStore((s) => s.tools);
  const updateMaterialStock = useAppStore((s) => s.updateMaterialStock);
  const updateToolMaintenance = useAppStore((s) => s.updateToolMaintenance);

  const [activeTab, setActiveTab] = useState<'materials' | 'tools'>('materials');
  const [editingMaterial, setEditingMaterial] = useState<string | null>(null);
  const [editStock, setEditStock] = useState(0);

  const lowStockMaterials = materials.filter((m) => m.stock < m.minStock);

  const toolStatusLabels: Record<string, { label: string; color: string }> = {
    normal: { label: '正常', color: 'bg-green-100 text-green-700' },
    maintenance: { label: '保养中', color: 'bg-yellow-100 text-yellow-700' },
    broken: { label: '故障', color: 'bg-red-100 text-red-700' },
  };

  const handleUpdateStock = (materialId: string) => {
    updateMaterialStock(materialId, editStock);
    setEditingMaterial(null);
  };

  const handleMaintenance = (toolId: string) => {
    updateToolMaintenance(toolId, new Date().toLocaleDateString('zh-CN'));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">物料与工具管理</h1>
          <p className="text-gray-500 mt-1">管理缝纫物料库存和设备保养</p>
        </div>

        {lowStockMaterials.length > 0 && (
          <Card className="mb-6 border-orange-200 bg-orange-50/50">
            <CardBody className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-orange-800">库存预警</p>
                  <p className="text-sm text-orange-700 mt-0.5">
                    有 {lowStockMaterials.length} 种物料库存低于安全库存，请及时补货
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        )}

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('materials')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition ${
              activeTab === 'materials'
                ? 'bg-amber-500 text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Package className="w-4 h-4" />
            物料库存
          </button>
          <button
            onClick={() => setActiveTab('tools')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition ${
              activeTab === 'tools'
                ? 'bg-amber-500 text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Wrench className="w-4 h-4" />
            工具设备
          </button>
        </div>

        {activeTab === 'materials' && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-gray-900">物料清单</h2>
                <Button size="sm" variant="outline" leftIcon={<Plus className="w-4 h-4" />}>
                  添加物料
                </Button>
              </div>
            </CardHeader>
            <CardBody className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">物料名称</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">分类</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">当前库存</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">安全库存</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">单位</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">上次补货</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {materials.map((m) => (
                      <tr key={m.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                              m.stock < m.minStock ? 'bg-red-100' : 'bg-amber-100'
                            }`}>
                              <Package className={`w-4 h-4 ${m.stock < m.minStock ? 'text-red-600' : 'text-amber-600'}`} />
                            </div>
                            <span className="font-medium text-gray-800">{m.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{m.category}</td>
                        <td className="px-6 py-4">
                          {editingMaterial === m.id ? (
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                value={editStock}
                                onChange={(e) => setEditStock(Number(e.target.value))}
                                className="w-20 px-2 py-1 border border-gray-200 rounded text-sm"
                              />
                              <button
                                onClick={() => handleUpdateStock(m.id)}
                                className="text-sm text-amber-600 hover:underline"
                              >
                                确定
                              </button>
                            </div>
                          ) : (
                            <span className={`font-semibold ${
                              m.stock < m.minStock ? 'text-red-600' : 'text-gray-800'
                            }`}>
                              {m.stock}
                              {m.stock < m.minStock && (
                                <span className="ml-2 text-xs text-red-500">(库存不足)</span>
                              )}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{m.minStock}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{m.unit}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{m.lastRestock}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            {editingMaterial !== m.id && (
                              <>
                                <button
                                  onClick={() => { setEditingMaterial(m.id); setEditStock(m.stock); }}
                                  className="p-1.5 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded transition"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleUpdateStock(m.id + '')}
                                  className="p-1.5 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded transition"
                                  title="补货"
                                >
                                  <Plus className="w-4 h-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardBody>
          </Card>
        )}

        {activeTab === 'tools' && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-gray-900">工具设备</h2>
                <Button size="sm" variant="outline" leftIcon={<Plus className="w-4 h-4" />}>
                  添加设备
                </Button>
              </div>
            </CardHeader>
            <CardBody className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">设备名称</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">品牌</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">购买日期</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">保养周期</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">上次保养</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">状态</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {tools.map((t) => {
                      const lastDate = new Date(t.lastMaintenance);
                      const nextDate = new Date(lastDate.getTime() + t.maintenanceCycle * 24 * 60 * 60 * 1000);
                      const daysLeft = Math.ceil((nextDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                      const needsMaintenance = daysLeft < 7;

                      return (
                        <tr key={t.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-lg bg-indigo-100 flex items-center justify-center">
                                <Wrench className="w-4 h-4 text-indigo-600" />
                              </div>
                              <span className="font-medium text-gray-800">{t.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">{t.brand}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{t.purchaseDate}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">每{t.maintenanceCycle}天</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-600">{t.lastMaintenance}</span>
                              {needsMaintenance && t.status === 'normal' && (
                                <span className="text-xs text-orange-500">({daysLeft}天后需保养)</span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${toolStatusLabels[t.status].color}`}>
                              {toolStatusLabels[t.status].label}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <Button
                              size="sm"
                              variant="ghost"
                              leftIcon={<RefreshCw className="w-4 h-4" />}
                              onClick={() => handleMaintenance(t.id)}
                            >
                              记录保养
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  );
}
