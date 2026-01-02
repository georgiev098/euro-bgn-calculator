import InputField from "./InputField";

export default function BillSection({
  bill,
  paidEur,
  paidBgn,
  setBill,
  setPaidEur,
  setPaidBgn,
}) {
  return (
    <div
      className="
        bg-white/70 backdrop-blur-xl 
        p-6 rounded-3xl 
        border border-gray-200 
        shadow-[0_4px_20px_rgba(0,0,0,0.06)]
      "
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-semibold text-gray-700">Сметка (EUR)</h2>

        <button
          onClick={() => {
            setBill("");
            setPaidEur("");
            setPaidBgn("");
          }}
          className="
            px-4 py-1 text-sm 
            bg-gray-100 hover:bg-gray-200 
            rounded-xl 
            transition
          "
        >
          Изчисти
        </button>
      </div>

      <div className="space-y-5">
        <InputField
          label="Сума (EUR)"
          placeholder="напр. 86.45"
          value={bill}
          onChange={setBill}
        />

        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="Платено (EUR)"
            placeholder="напр. 100"
            value={paidEur}
            onChange={setPaidEur}
          />

          <InputField
            label="Платено (BGN)"
            placeholder="напр. 200"
            value={paidBgn}
            onChange={setPaidBgn}
          />
        </div>
      </div>
    </div>
  );
}
