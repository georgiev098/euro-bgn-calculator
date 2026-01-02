export default function ResultSection({ changeEur, changeBgn }) {
  return (
    <div className="bg-white p-5 rounded-2xl border shadow-md mt-5">
      <h2 className="text-lg font-semibold mb-4 text-gray-700">Резултат</h2>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50 p-4 rounded-xl text-center border shadow-sm">
          <p className="text-gray-500 text-sm">EUR</p>
          <p className="text-2xl font-bold">{changeEur.toFixed(2)}</p>
        </div>

        <div className="bg-gray-50 p-4 rounded-xl text-center border shadow-sm">
          <p className="text-gray-500 text-sm">BGN</p>
          <p className="text-2xl font-bold">{changeBgn.toFixed(2)}</p>
          <p className="text-xs text-gray-400">по курс 1.95583</p>
        </div>
      </div>
    </div>
  );
}
