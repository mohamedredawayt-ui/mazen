import React, { useState, useEffect } from 'react';
import { getStats } from '../api';

function Dashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    approvedBookings: 0,
    pendingBookings: 0,
    totalRevenue: 0,
    activeWorkers: 0,
    totalVisitors: 0,
    conversionRate: 0,
    averageBookingValue: 0,
    recentBookings: [],
    regionStats: [],
    nationalityStats: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    // تحديث البيانات كل 10 ثواني
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const response = await getStats();
      setStats(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching stats:', error);
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'إجمالي الحجوزات',
      value: stats.totalBookings,
      icon: '📅',
      color: 'from-blue-500 to-blue-600',
      change: `${stats.approvedBookings} معتمدة`,
    },
    {
      title: 'الإيرادات',
      value: `${parseFloat(stats.totalRevenue).toLocaleString()} ر.س`,
      icon: '💰',
      color: 'from-green-500 to-green-600',
      change: `متوسط: ${stats.averageBookingValue} ر.س`,
    },
    {
      title: 'الحجوزات المعلقة',
      value: stats.pendingBookings,
      icon: '⏳',
      color: 'from-orange-500 to-orange-600',
      change: 'تحتاج مراجعة',
    },
    {
      title: 'العاملات النشطات',
      value: stats.activeWorkers,
      icon: '👷',
      color: 'from-purple-500 to-purple-600',
      change: 'متاح للحجز',
    },
  ];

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
          <h1 className="text-3xl font-bold text-gray-800">لوحة التحكم الرئيسية</h1>
          <p className="text-gray-500 mt-1">نظرة عامة على نشاط النظام 🔴 Live</p>
        </div>
        <button 
          onClick={fetchStats}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
        >
          تحديث البيانات
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className={`bg-gradient-to-r ${card.color} p-6 text-white`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">{card.title}</p>
                  <p className="text-3xl font-bold mt-2">{card.value}</p>
                  <p className="text-sm mt-2">
                    <span className="bg-white bg-opacity-20 px-2 py-1 rounded">
                      {card.change}
                    </span>
                  </p>
                </div>
                <div className="text-5xl opacity-80">{card.icon}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">آخر الحجوزات</h3>
          <div className="space-y-3">
            {stats.recentBookings && stats.recentBookings.length > 0 ? (
              stats.recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors border-r-4"
                  style={{
                    borderColor: 
                      booking.admin_status === 'approved' ? '#10b981' :
                      booking.admin_status === 'rejected' ? '#ef4444' : '#f59e0b'
                  }}
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{booking.full_name}</p>
                    <p className="text-sm text-gray-500">
                      {booking.service_price} ر.س - {new Date(booking.created_at).toLocaleDateString('ar-SA')}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    booking.admin_status === 'approved' ? 'bg-green-100 text-green-800' :
                    booking.admin_status === 'rejected' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {booking.admin_status === 'approved' ? 'معتمد' :
                     booking.admin_status === 'rejected' ? 'مرفوض' : 'معلق'}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">لا توجد حجوزات حديثة</p>
            )}
          </div>
        </div>

        {/* Top Regions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">أكثر المناطق حجزاً</h3>
          <div className="space-y-4">
            {stats.regionStats && stats.regionStats.length > 0 ? (
              stats.regionStats.map((region, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700 font-medium">{region.service_region}</span>
                    <span className="text-blue-600 font-bold">{region.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all" 
                      style={{ 
                        width: `${(region.count / stats.totalBookings) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">لا توجد بيانات متاحة</p>
            )}
          </div>
        </div>
      </div>

      {/* Nationality Stats */}
      {stats.nationalityStats && stats.nationalityStats.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">الحجوزات حسب الجنسية</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {stats.nationalityStats.map((nat, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{nat.count}</p>
                <p className="text-sm text-gray-600 mt-1">{nat.service_nationality}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
