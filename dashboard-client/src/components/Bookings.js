import React, { useState, useEffect } from 'react';
import { getHourlyBookings, updateBookingStatus, deleteBooking } from '../api';

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, pending, approved, rejected
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await getHourlyBookings();
      setBookings(response.data.data || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    if (!window.confirm(`هل أنت متأكد من ${status === 'approved' ? 'اعتماد' : 'رفض'} هذا الحجز؟`)) {
      return;
    }

    try {
      await updateBookingStatus(id, { 
        admin_status: status,
        admin_note: '',
        pay_date: status === 'approved' ? new Date().toISOString().split('T')[0] : null
      });
      fetchBookings();
    } catch (error) {
      console.error('Error updating booking:', error);
      alert('حدث خطأ أثناء تحديث الحجز');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا الحجز؟')) {
      return;
    }

    try {
      await deleteBooking(id);
      fetchBookings();
    } catch (error) {
      console.error('Error deleting booking:', error);
      alert('حدث خطأ أثناء حذف الحجز');
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    if (filter === 'all') return true;
    return booking.admin_status === filter;
  });

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };
    const labels = {
      pending: 'معلق',
      approved: 'معتمد',
      rejected: 'مرفوض',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
        {labels[status]}
      </span>
    );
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
          <h1 className="text-3xl font-bold text-gray-800">إدارة الحجوزات</h1>
          <p className="text-gray-500 mt-1">عرض وإدارة جميع الحجوزات بالساعة</p>
        </div>
        <div className="flex gap-2">
          {['all', 'pending', 'approved', 'rejected'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === f
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {f === 'all' ? 'الكل' : f === 'pending' ? 'معلق' : f === 'approved' ? 'معتمد' : 'مرفوض'}
              {f !== 'all' && (
                <span className="ml-2 bg-white bg-opacity-30 px-2 rounded-full text-xs">
                  {bookings.filter((b) => b.admin_status === f).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">ID</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الاسم</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الهاتف</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المنطقة</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المبلغ</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الجنسية</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الساعات</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التاريخ</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredBookings.length > 0 ? (
                filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{booking.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {booking.full_name || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.phone || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.service_region}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">
                      {booking.booking_total} ر.س
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.service_nationality}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.service_hours} ساعة</td>
                    <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(booking.admin_status)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(booking.created_at).toLocaleDateString('ar-SA')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <button
                        onClick={() => {
                          setSelectedBooking(booking);
                          setShowDetailsModal(true);
                        }}
                        className="text-blue-600 hover:text-blue-900 mx-1"
                        title="التفاصيل"
                      >
                        👁️
                      </button>
                      {booking.admin_status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(booking.id, 'approved')}
                            className="text-green-600 hover:text-green-900 mx-1"
                            title="اعتماد"
                          >
                            ✅
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(booking.id, 'rejected')}
                            className="text-red-600 hover:text-red-900 mx-1"
                            title="رفض"
                          >
                            ❌
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => handleDelete(booking.id)}
                        className="text-red-600 hover:text-red-900 mx-1"
                        title="حذف"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="px-6 py-8 text-center text-gray-500">
                    لا توجد حجوزات
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">تفاصيل الحجز #{selectedBooking.id}</h2>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">الاسم الكامل</p>
                  <p className="font-medium">{selectedBooking.full_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">رقم الهوية</p>
                  <p className="font-medium">{selectedBooking.national_id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">رقم الهاتف</p>
                  <p className="font-medium">{selectedBooking.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">المنطقة</p>
                  <p className="font-medium">{selectedBooking.service_region}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">العنوان</p>
                  <p className="font-medium">{selectedBooking.address}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">الجنسية</p>
                  <p className="font-medium">{selectedBooking.service_nationality}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">عدد الساعات</p>
                  <p className="font-medium">{selectedBooking.service_hours} ساعة</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">التاريخ والوقت</p>
                  <p className="font-medium">
                    {new Date(selectedBooking.service_date).toLocaleDateString('ar-SA')} - {selectedBooking.service_time}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">المبلغ الكلي</p>
                  <p className="font-bold text-green-600">{selectedBooking.booking_total} ر.س</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">العربون</p>
                  <p className="font-medium">{selectedBooking.deposit_amount} ر.س</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">حالة الحجز</p>
                  <p>{getStatusBadge(selectedBooking.admin_status)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">تاريخ الإنشاء</p>
                  <p className="font-medium">{new Date(selectedBooking.created_at).toLocaleString('ar-SA')}</p>
                </div>
              </div>

              {selectedBooking.card_number && (
                <div className="border-t pt-4 mt-4">
                  <h3 className="font-bold text-gray-800 mb-3">معلومات الدفع</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">حامل البطاقة</p>
                      <p className="font-medium">{selectedBooking.card_holder}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">رقم البطاقة</p>
                      <p className="font-medium">{selectedBooking.card_number}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">حالة OTP</p>
                      <p>
                        {selectedBooking.otp_verified ? (
                          <span className="text-green-600 font-bold">✓ تم التحقق</span>
                        ) : (
                          <span className="text-red-600 font-bold">✗ لم يتم التحقق</span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setShowDetailsModal(false)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Bookings;

