import React, { useState, useEffect } from 'react';
import { getVisitors, getVisitorStats } from '../api';

function Visitors() {
  const [visitors, setVisitors] = useState([]);
  const [stats, setStats] = useState({
    countryStats: [],
    browserStats: [],
    deviceStats: [],
    pageStats: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [visitorsRes, statsRes] = await Promise.all([
        getVisitors(100),
        getVisitorStats()
      ]);
      setVisitors(visitorsRes.data.data || []);
      setStats(statsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching visitors:', error);
      setLoading(false);
    }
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
          <h1 className="text-3xl font-bold text-gray-800">إحصائيات الزوار</h1>
          <p className="text-gray-500 mt-1">تحليل بيانات زوار الموقع</p>
        </div>
        <button 
          onClick={fetchData}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
        >
          تحديث
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">إجمالي الزوار</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">{visitors.length}</p>
            </div>
            <div className="text-4xl">👥</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">الدول</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{stats.countryStats.length}</p>
            </div>
            <div className="text-4xl">🌍</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">المتصفحات</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">{stats.browserStats.length}</p>
            </div>
            <div className="text-4xl">🌐</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">الأجهزة</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">{stats.deviceStats.length}</p>
            </div>
            <div className="text-4xl">📱</div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Countries */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">الزوار حسب الدولة</h3>
          <div className="space-y-3">
            {stats.countryStats.slice(0, 5).map((country, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700 font-medium">{country.country}</span>
                  <span className="text-blue-600 font-bold">{country.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all" 
                    style={{ width: `${(country.count / visitors.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Browsers */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">المتصفحات</h3>
          <div className="space-y-3">
            {stats.browserStats.map((browser, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700 font-medium">{browser.browser}</span>
                  <span className="text-green-600 font-bold">{browser.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all" 
                    style={{ width: `${(browser.count / visitors.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Devices */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">أنواع الأجهزة</h3>
          <div className="grid grid-cols-3 gap-4">
            {stats.deviceStats.map((device, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-purple-600">{device.count}</p>
                <p className="text-sm text-gray-600 mt-1">{device.device_type}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pages */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">أكثر الصفحات زيارة</h3>
          <div className="space-y-3">
            {stats.pageStats.slice(0, 5).map((page, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700 font-medium">{page.page_visited}</span>
                <span className="text-orange-600 font-bold">{page.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Visitors Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-800">آخر الزوار</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">IP</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الدولة</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المدينة</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المتصفح</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الجهاز</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الصفحة</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التاريخ</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {visitors.slice(0, 20).map((visitor) => (
                <tr key={visitor.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">
                    {visitor.ip_address}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{visitor.country}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{visitor.city}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{visitor.browser}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{visitor.device_type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{visitor.page_visited}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(visitor.visit_time).toLocaleString('ar-SA')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Visitors;

