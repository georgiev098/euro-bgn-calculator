import { useState, useMemo } from "react";
import Header from "./components/Header";
import BillSection from "./components/BillSection";
import ResultSection from "./components/ResultSection";

const RATE = 1.95583;

export default function App() {
  const [bill, setBill] = useState("");
  const [paidEur, setPaidEur] = useState("");
  const [paidBgn, setPaidBgn] = useState("");

  // --- ERROR CALCULATION ---
  const paidTotalEur = (Number(paidEur) || 0) + (Number(paidBgn) || 0) / RATE;
  const billValue = Number(bill) || 0;
  const hasError = paidTotalEur < billValue && (paidEur || paidBgn);

  const { changeEur, changeBgn } = useMemo(() => {
    const changeEur = Math.max(0, paidTotalEur - billValue);
    return {
      changeEur,
      changeBgn: changeEur * RATE,
    };
  }, [billValue, paidTotalEur]);

  return (
    <div className="max-w-xl mx-auto mt-10 px-4 pb-10 transition-colors duration-300 text-gray-900 min-h-screen">
      <Header />

      <BillSection
        bill={bill}
        paidEur={paidEur}
        paidBgn={paidBgn}
        setBill={setBill}
        setPaidEur={setPaidEur}
        setPaidBgn={setPaidBgn}
        hasError={hasError}
      />

      {!hasError && (
        <ResultSection changeEur={changeEur} changeBgn={changeBgn} />
      )}

      {hasError && (
        <div className="mt-5 bg-red-100 border-red-400 text-red-700 px-4 py-3 rounded-xl">
          Платената сума е по-малка от сметката.
        </div>
      )}
    </div>
  );
}
