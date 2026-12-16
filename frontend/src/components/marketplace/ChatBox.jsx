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
  const [bukaTawar, setBukaTawar] = useState(false);
  const [jumlah, setJumlah] = useState("");
  const [harga, setHarga] = useState("");

  function tambahPesan(isi) {
    setPesan((lama) => [...lama, { id: Date.now(), dariSaya: true, ...isi }]);
  }

  function kirim() {
    if (!teks.trim()) return;
    tambahPesan({ teks });
    setTeks("");
  }

  function kirimFoto(e) {
    const file = e.target.files[0];
    if (!file) return;
    tambahPesan({ foto: URL.createObjectURL(file) });
    e.target.value = "";
  }

  function ajukanHarga() {
    if (Number(jumlah) <= 0 || Number(harga) <= 0) return;
    const rupiah = Number(harga).toLocaleString("id-ID");
    tambahPesan({ teks: `Tawaran borongan: ${jumlah} unit seharga Rp${rupiah}` });
    setJumlah("");
    setHarga("");
    setBukaTawar(false);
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
            {p.foto ? (
              <img src={p.foto} alt="Foto bahan sisa" className="inline-block max-h-40 rounded-lg" />
            ) : (
              <span
                className={`inline-block rounded-lg px-3 py-2 text-sm ${
                  p.dariSaya ? "bg-forest text-white" : "bg-slate-100 text-slate-800"
                }`}
              >
                {p.teks}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="space-y-2 border-t border-slate-200 p-3">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setBukaTawar(!bukaTawar)}>
            {bukaTawar ? "Batal" : "Ajukan harga borongan"}
          </Button>
          <label className="cursor-pointer rounded-lg border border-forest px-3 py-1.5 text-sm font-semibold text-forest">
            Kirim foto
            <input type="file" accept="image/*" onChange={kirimFoto} className="hidden" />
          </label>
        </div>

        {bukaTawar && (
          <div className="flex gap-2">
            <Input
              name="jumlah"
              type="number"
              value={jumlah}
              onChange={(e) => setJumlah(e.target.value)}
              placeholder="Jumlah"
              aria-label="Jumlah"
            />
            <Input
              name="harga"
              type="number"
              value={harga}
              onChange={(e) => setHarga(e.target.value)}
              placeholder="Harga total (Rp)"
              aria-label="Harga total"
            />
            <Button onClick={ajukanHarga}>Ajukan</Button>
          </div>
        )}

        <div className="flex gap-2">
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
    </div>
  );
}