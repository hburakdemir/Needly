const statusMap = {
  PENDING: 'Bekliyor',
  APPROVED: 'Onaylandı',
  REJECTED: 'Reddedildi'
};

export default function NeedList({ items, user, onApprove, onReject }) {
  if (!items.length) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow">
        Kayıt bulunamadı.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="bg-white p-5 rounded-2xl shadow">
          <div className="flex flex-col gap-3 md:flex-row md:justify-between">
            <div>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-slate-600 mt-1">{item.description}</p>

              <div className="mt-3 text-sm text-slate-500 space-y-1">
                <p>Durum: {statusMap[item.status] || item.status}</p>
                <p>Oluşturan: {item.createdBy?.name || item.createdBy?.email}</p>
                {item.approvedBy && (
                  <p>Onaylayan: {item.approvedBy?.name || item.approvedBy?.email}</p>
                )}
              </div>
            </div>

            {(user?.role === 'ADMIN' || user?.role === 'MANAGER') && item.status === 'PENDING' && (
              <div className="flex gap-2">
                <button
                  onClick={() => onApprove(item.id)}
                  className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg"
                >
                  Onayla
                </button>
                <button
                  onClick={() => onReject(item.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg"
                >
                  Reddet
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
