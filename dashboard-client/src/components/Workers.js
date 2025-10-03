import React, { useState, useEffect } from 'react';
import { getWorkers, createWorker, updateWorker, deleteWorker } from '../api';

function Workers() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingWorker, setEditingWorker] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    nationality: '',
    age: '',
    years_exp: '',
    city: '',
    salary: '',
    languages: '',
    skills: '',
    rating: '4.0',
  });

  useEffect(() => {
    fetchWorkers();
  }, []);

  const fetchWorkers = async () => {
    try {
      const response = await getWorkers();
      setWorkers(response.data.data || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching workers:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingWorker) {
        await updateWorker(editingWorker.id, formData);
      } else {
        await createWorker(formData);
      }
      fetchWorkers();
      setShowAddModal(false);
      setEditingWorker(null);
      resetForm();
    } catch (error) {
      console.error('Error saving worker:', error);
      alert('حدث خطأ أثناء حفظ البيانات');
    }
  };

  const handleEdit = (worker) => {
    setEditingWorker(worker);
    setFormData({
      name: worker.name,
      nationality: worker.nationality,
      age: worker.age.toString(),
      years_exp: worker.years_exp.toString(),
      city: worker.city,
      salary: worker.salary.toString(),
      languages: worker.languages,
      skills: worker.skills,
      rating: worker.rating.toString(),
    });
    setShowAddModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذه العاملة؟')) {
      return;
    }

    try {
      await deleteWorker(id);
      fetchWorkers();
    } catch (error) {
      console.error('Error deleting worker:', error);
      alert('حدث خطأ أثناء الحذف');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      nationality: '',
      age: '',
      years_exp: '',
      city: '',
      salary: '',
      languages: '',
      skills: '',
      rating: '4.0',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">إدارة العاملات</h1>
          <p className="text-gray-500 mt-1">عرض وإدارة جميع العاملات المتاحات</p>
        </div>
        <button
          onClick={() => {
            setEditingWorker(null);
            resetForm();
            setShowAddModal(true);
          }}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg flex items-center gap-2"
        >
          <span>➕</span>
          <span>إضافة عاملة جديدة</span>
        </button>
      </div>

      {/* Workers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {workers.map((worker) => (
          <div key={worker.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 text-white text-center">
              <div className="w-20 h-20 bg-white rounded-full mx-auto mb-3 flex items-center justify-center text-4xl">
                👷
              </div>
              <h3 className="font-bold text-lg">{worker.name}</h3>
              <p className="text-sm opacity-90">{worker.nationality}</p>
            </div>

            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">العمر:</span>
                <span className="font-medium">{worker.age} سنة</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">الخبرة:</span>
                <span className="font-medium">{worker.years_exp} سنوات</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">المدينة:</span>
                <span className="font-medium">{worker.city}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">الراتب:</span>
                <span className="font-bold text-green-600">{worker.salary} ر.س</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">التقييم:</span>
                <span className="font-medium">⭐ {worker.rating}</span>
              </div>

              <div className="pt-2 border-t">
                <p className="text-xs text-gray-600 mb-1">المهارات:</p>
                <p className="text-xs text-gray-800">{worker.skills}</p>
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  onClick={() => handleEdit(worker)}
                  className="flex-1 bg-blue-100 text-blue-700 py-2 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
                >
                  ✏️ تعديل
                </button>
                <button
                  onClick={() => handleDelete(worker.id)}
                  className="flex-1 bg-red-100 text-red-700 py-2 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium"
                >
                  🗑️ حذف
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {workers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">لا توجد عاملات متاحة</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">
                {editingWorker ? 'تعديل بيانات العاملة' : 'إضافة عاملة جديدة'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الاسم</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الجنسية</label>
                  <input
                    type="text"
                    required
                    value={formData.nationality}
                    onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">العمر</label>
                  <input
                    type="number"
                    required
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">سنوات الخبرة</label>
                  <input
                    type="number"
                    required
                    value={formData.years_exp}
                    onChange={(e) => setFormData({ ...formData, years_exp: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">المدينة</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الراتب (ر.س)</label>
                  <input
                    type="number"
                    required
                    value={formData.salary}
                    onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">اللغات</label>
                <input
                  type="text"
                  required
                  value={formData.languages}
                  onChange={(e) => setFormData({ ...formData, languages: e.target.value })}
                  placeholder="مثال: العربية, الإنجليزية"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">المهارات</label>
                <textarea
                  required
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  placeholder="مثال: تنظيف, طبخ, رعاية أطفال"
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingWorker ? 'حفظ التعديلات' : 'إضافة'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingWorker(null);
                    resetForm();
                  }}
                  className="flex-1 bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Workers;

