export default function Header() {
  return (
    <div className="mb-7 flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 drop-shadow-sm">
          Калкулатор за ресто
        </h1>
        <p className="text-sm text-gray-500">
          Курс: <strong>1.95583 BGN</strong> / 1 EUR
        </p>
      </div>
    </div>
  );
}
