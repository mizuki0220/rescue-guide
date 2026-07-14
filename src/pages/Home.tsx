import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 p-5">
      <div className="mx-auto max-w-md">
        <h1 className="mb-6 text-center text-3xl font-bold text-red-600">
          人命救助の手引き
        </h1>

        <p className="mb-2 text-center text-gray-600">
          今の状況を入力してください
        </p>

        <input
          type="text"
          placeholder="詰まった、出血、事故など"
          className="w-full rounded-lg border bg-white p-4 text-lg shadow-sm"
        />

        <button className="mt-3 w-full rounded-lg bg-gray-800 p-4 text-lg font-bold text-white">
            🔍 検索
        </button>

        <div className="grid grid-cols-2 gap-3">
            <a
            href="tel:119"
            className="mt-6 block w-full rounded-lg bg-red-600 p-3 text-center text-xl font-bold text-white shadow-lg whitespace-nowrap">
                🚑 救急車を呼ぶ<br/>
                １１９
            </a>

            <a  
            href="tel:110"
            className="mt-6 block w-full rounded-lg bg-blue-600 p-3 text-center text-xl font-bold text-white shadow-lg whitespace-nowrap">
                🚓 警察へ通報<br/>
                １１０
            </a>
        </div>

        <section className="mt-8">
          <h2 className="mb-4 text-xl font-bold">
            よくある緊急事態
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <Link
                to="/guide/unconscious"
                className="rounded-lg bg-white p-4 shadow text-center"
                >
                🫀
                <br />
                意識がない
            </Link>

            <Link
                to="/guide/bleeding"
                className="rounded-lg bg-white p-4 shadow text-center"
                >
              🩸<br />
              出血
            </Link>

            <Link
                to="/guide/choking"
                className="rounded-lg bg-white p-4 shadow text-center"
                >
              😮‍💨<br />
              のどに詰まった
            </Link>

           <Link
                to="/guide/burn"
                className="rounded-lg bg-white p-4 shadow text-center"
                >
              やけど
            </Link>

            <Link
                to="/guide/traffic-accident"
                className="rounded-lg bg-white p-4 shadow text-center"
                >
              💥<br />
              交通事故
            </Link>

            <Link
                to="/guide/chest-pain"
                className="rounded-lg bg-white p-4 shadow text-center"
                >
              ❤️<br />
              胸が痛い
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}