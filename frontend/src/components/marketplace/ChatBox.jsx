import { useState } from "react";
import Button from "../common/Button";
import Input from "../common/Input";

const contohPesan = [
  { id: 1, dariSaya: false, teks: "Halo, kain sisanya masih ada?" },
  { id: 2, dariSaya: true, teks: "Masih, sekitar 5 kg." },
];

export default function ChatBox({ produk }) {
  const [pesan, setPesan] = useState(contohPesan);
  const [teks, setTeks] = useState("");

  function kirim() {
    if (!teks.trim()) return;
    setPesan([...pesan, { id: Date.now(), dariSaya: true, teks }]);
    setTeks("");
  }

  return (
    <div className="flex h-[500px] flex-col rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-forest/5 px-4 py-2">
  <p className="text-xs text-slate-500">Produk yang dibahas</p>
  <p className="text-sm font-semibold text-forest">{produk}</p>
</div>  
      <div className="flex-1 space-y-2 overflow-y-auto p-4">
        {pesan.map((p) => (
          <div key={p.id} className={p.dariSaya ? "text-right" : "text-left"}>
            <span
              className={`inline-block rounded-lg px-3 py-2 text-sm ${
                p.dariSaya ? "bg-forest text-white" : "bg-slate-100 text-slate-800"
              }`}
            >
              {p.teks}
            </span>
          </div>
        ))}
      </div>

      <div className="flex gap-2 border-t border-slate-200 p-3">
        <Input
          name="pesan"
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && kirim()}
          placeholder="Tulis pesan..."
          aria-label="Tulis pesan"
        />
        <Button variant="secondary" onClick={kirim}>
          Kirim
        </Button>
      </div>
    </div>
  );
}