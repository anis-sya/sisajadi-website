import { useState } from "react";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";

const contohPesanan = [
  { id: "SJ-001", pembeli: "Rina", produk: "Kain katun sisa, 5 kg", kirim: "Pick-up", status: "Menunggu konfirmasi", resi: "" },
  { id: "SJ-002", pembeli: "Budi", produk: "Kertas art carton, 10 kg", kirim: "Kargo", status: "Menunggu konfirmasi", resi: "" },
];

const warnaStatus = {
  "Menunggu konfirmasi": "bg-amber-100 text-amber-700",
  Diproses: "bg-sky-100 text-sky-700",
  "Siap diambil": "bg-forest/10 text-forest",
  Dikirim: "bg-forest/10 text-forest",
};

function LencanaStatus({ status }) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
        warnaStatus[status] || "bg-slate-100 text-slate-700"
      }`}
    >
      {status}
    </span>
  );
}

export default function IncomingOrdersPage() {
  const [pesanan, setPesanan] = useState(contohPesanan);

  function ubah(id, data) {
    setPesanan((lama) => lama.map((p) => (p.id === id ? { ...p, ...data } : p)));
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-forest">Pesanan Masuk</h1>
      <p className="mt-1 text-sm text-slate-500">
        Konfirmasi pesanan dan perbarui statusnya.
      </p>

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3 font-semibold">Pesanan</th>
              <th className="px-4 py-3 font-semibold">Pembeli</th>
              <th className="px-4 py-3 font-semibold">Produk</th>
              <th className="px-4 py-3 font-semibold">Pengiriman</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {pesanan.map((p) => (
              <tr key={p.id} className="border-t border-slate-200 align-top">
                <td className="px-4 py-3 font-semibold text-slate-800">{p.id}</td>
                <td className="px-4 py-3 text-slate-700">{p.pembeli}</td>
                <td className="px-4 py-3 text-slate-700">{p.produk}</td>
                <td className="px-4 py-3 text-slate-700">{p.kirim}</td>
                <td className="px-4 py-3">
                  <LencanaStatus status={p.status} />
                  {p.status === "Dikirim" && (
                    <p className="mt-1 text-xs text-slate-500">Resi: {p.resi}</p>
                  )}
                </td>
                <td className="px-4 py-3">
                  {p.status === "Menunggu konfirmasi" && (
                    <Button size="sm" onClick={() => ubah(p.id, { status: "Diproses" })}>
                      Konfirmasi
                    </Button>
                  )}

                  {p.status === "Diproses" && p.kirim === "Pick-up" && (
                    <Button size="sm" onClick={() => ubah(p.id, { status: "Siap diambil" })}>
                      Siap diambil
                    </Button>
                  )}

                  {p.status === "Diproses" && p.kirim === "Kargo" && (
                    <div className="flex min-w-[260px] gap-2">
                      <Input
                        name={`resi-${p.id}`}
                        value={p.resi}
                        onChange={(e) => ubah(p.id, { resi: e.target.value })}
                        placeholder="Nomor resi"
                        aria-label="Nomor resi"
                      />
                      <Button
                        size="sm"
                        onClick={() => p.resi.trim() && ubah(p.id, { status: "Dikirim" })}
                      >
                        Kirim
                      </Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}