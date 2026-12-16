import { useState } from "react";
import ChatBox from "../../components/marketplace/ChatBox";

const contohPercakapan = [
  { id: 1, nama: "Konveksi Berkah", produk: "Kain katun sisa" },
  { id: 2, nama: "Percetakan Maju", produk: "Kertas art carton" },
];

export default function ChatPage() {
  const [aktif, setAktif] = useState(contohPercakapan[0]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-forest">Chat & Negosiasi</h1>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          {contohPercakapan.map((c) => (
            <button
              key={c.id}
              onClick={() => setAktif(c)}
              className={`w-full rounded-xl border p-3 text-left ${
                aktif.id === c.id
                  ? "border-forest bg-forest/5"
                  : "border-slate-200 bg-white"
              }`}
            >
              <p className="text-sm font-semibold text-slate-800">{c.nama}</p>
              <p className="text-xs text-slate-500">{c.produk}</p>
            </button>
          ))}
        </div>

        <div className="md:col-span-2">
          <ChatBox key={aktif.id} produk={aktif.produk} />
        </div>
      </div>
    </div>
  );
}