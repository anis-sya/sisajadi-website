import { useState } from "react";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";

const contohPesanan = [
  { id: "SJ-001", pembeli: "Rina", produk: "Kain katun sisa, 5 kg", kirim: "Pick-up", status: "Menunggu konfirmasi", resi: "" },
  { id: "SJ-002", pembeli: "Budi", produk: "Kertas art carton, 10 kg", kirim: "Kargo", status: "Menunggu konfirmasi", resi: "" },
];

export default function IncomingOrdersPage() {
  const [pesanan, setPesanan] = useState(contohPesanan);

  function ubah(id, data) {
    setPesanan((lama) => lama.map((p) => (p.id === id ? { ...p, ...data } : p)));
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-forest">Pesanan Masuk</h1>

      <div className="mt-4 space-y-3">
        {pesanan.map((p) => (
          <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-800">{p.id} · {p.pembeli}</p>
            <p className="text-sm text-slate-500">{p.produk} · {p.kirim}</p>
            <p className="mt-1 text-sm font-semibold text-forest">{p.status}</p>
            {p.status === "Dikirim" && <p className="text-sm">Resi: {p.resi}</p>}

            <div className="mt-3 flex gap-2">
              {p.status === "Menunggu konfirmasi" && (
                <Button onClick={() => ubah(p.id, { status: "Diproses" })}>Konfirmasi</Button>
              )}

              {p.status === "Diproses" && p.kirim === "Pick-up" && (
                <Button onClick={() => ubah(p.id, { status: "Siap diambil" })}>Siap diambil</Button>
              )}

              {p.status === "Diproses" && p.kirim === "Kargo" && (
                <>
                  <Input
                    name={`resi-${p.id}`}
                    value={p.resi}
                    onChange={(e) => ubah(p.id, { resi: e.target.value })}
                    placeholder="Nomor resi"
                    aria-label="Nomor resi"
                  />
                  <Button onClick={() => p.resi.trim() && ubah(p.id, { status: "Dikirim" })}>
                    Kirim
                  </Button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}