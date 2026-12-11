import {useEffect, useState} from 'react';

// Quyết định 1: Ngày dạng "Thứ Hai, 14/12", giờ dạng "09:00–10:00"
const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

function formatDate(dateStr) {
  // dateStr: "YYYY-MM-DD"
  const [year, month, day] = dateStr.split('-').map(Number);
  const d = new Date(year, month - 1, day);
  const weekday = WEEKDAYS[d.getDay()];
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  return `${weekday}, ${dd}/${mm}`;
}

function formatTimeRange(start, end) {
  // Quyết định 1: "09:00–10:00"
  return `${start}–${end}`;
}

export default function MyBookings({onBookRoom}) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  // Quyết định 4: id của booking đang chờ xác nhận hủy
  const [confirmingId, setConfirmingId] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/bookings?owner=Nam')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách lịch');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setBookings(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const cancelBooking = async (id) => {
    setError('');
    try {
      const response = await fetch(`/api/bookings/${id}/cancel`, {method: 'PATCH'});
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.error || 'Không thể hủy lịch');
      }
      setBookings((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setConfirmingId(null);
    }
  };

  if (loading) {
    return <p className="status-text">Đang tải lịch đặt phòng...</p>;
  }

  return (
    <section className="my-bookings">
      {error && <p className="error-text">{error}</p>}

      {/* Quyết định 5: empty state có lời nhắn và nút Đặt phòng */}
      {bookings.length === 0 ? (
        <div className="empty-state">
          <p>Bạn chưa có lịch đặt phòng nào.</p>
          <button type="button" className="btn-primary" onClick={onBookRoom}>
            Đặt phòng
          </button>
        </div>
      ) : (
        /* Quyết định 2: danh sách thẻ, không dùng bảng */
        <ul className="booking-list">
          {bookings.map((booking) => (
            <li key={booking.id} className="booking-card">
              <div className="booking-card-main">
                <div>
                  {/* Quyết định 1: format ngày và giờ */}
                  <h3 className="booking-title">{booking.title}</h3>
                  <p className="booking-room">{booking.roomName}</p>
                  <p className="booking-time">
                    {formatDate(booking.date)}&nbsp;&nbsp;
                    {formatTimeRange(booking.startTime, booking.endTime)}
                  </p>
                </div>

                {/* Quyết định 4: xác nhận hủy trong thẻ, không dùng confirm() */}
                <div className="booking-actions">
                  {confirmingId === booking.id ? (
                    <>
                      <button
                        type="button"
                        className="btn-danger"
                        onClick={() => cancelBooking(booking.id)}
                      >
                        Chắc chắn hủy
                      </button>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => setConfirmingId(null)}
                      >
                        Giữ lại
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setConfirmingId(booking.id)}
                    >
                      Hủy
                    </button>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
