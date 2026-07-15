import { Link } from "react-router-dom";

export default function Unconscious() {
  return (
    <main className="min-h-screen bg-slate-100 p-5">
        <div className="mx-auto max-w-md">
            <Link
            to="/"
            className="mb-6 inline-block rounded-lg bg-gray-600 px-4 py-2 font-bold text-white"
            >
            ← トップへ戻る
            </Link>

            <h1 className="mb-4 text-3xl font-bold">
            🫀 意識がない
            </h1>

            <div className="space-y-4">
            <section className="rounded-lg bg-white p-4 shadow">
                <h2 className="font-bold">
                STEP 1
                </h2>

                <p className="mt-2">
                周囲の安全を確認する
                </p>
            </section>

            <section className="rounded-lg bg-white p-4 shadow">
                <h2 className="font-bold">
                STEP 2
                </h2>

                <p className="mt-2">
                肩を叩きながら
                「大丈夫ですか？」
                と呼びかける
                </p>
            </section>

            <section className="rounded-lg bg-white p-4 shadow">
                <h2 className="font-bold">
                STEP 3
                </h2>

                <div className="flex items-center justify-between gap-4">
                    <p className="mt-2">
                        119番へ通報する
                    </p>

                    <a
                    href="tel:119" 
                    className="rounded-lg bg-red-600 px-4 py-2 text-lg font-bold text-white shadow-lg"
                    >
                        １１９にTEL
                    </a>
                </div>
            </section>

            <section className="rounded-lg bg-white p-4 shadow">
                <h2 className="font-bold">
                STEP 4
                </h2>

                <p className="mt-2">
                口や鼻に耳や手を近づけ<br/>
                普段どおりの呼吸があるか確認する
                </p>
            </section>

            <section className="rounded-lg bg-white p-4 shadow">
                <h2 className="font-bold">
                    STEP 5
                </h2>

                <div className="mt-4 space-y-4">

                    <div className="flex items-center justify-between rounded-lg bg-green-50 p-3">
                        <div>
                            <p className="font-bold text-green-700">
                            呼吸がある場合
                            </p>

                            <p className="text-sm">
                            回復体位にして様子を観察
                            </p>
                        </div>

                        <Link
                            to="/guide/recoveryPosition"
                            className="rounded-lg bg-green-600 px-4 py-2 font-bold text-white"
                        >
                            やり方
                        </Link>
                        </div>

                        <div className="flex items-center justify-between rounded-lg bg-red-50 p-3">
                        <div>
                            <p className="font-bold text-red-700">
                            呼吸がない・分からない場合
                            </p>

                            <p className="text-sm">
                            心臓マッサージを開始する
                            </p>
                        </div>

                        <Link
                            to="/guide/cpr"
                            className="rounded-lg bg-red-600 px-4 py-2 font-bold text-white"
                        >
                            やり方
                        </Link>
                    </div>

                </div>
            </section>
            <section className="rounded-lg bg-white p-4 shadow">
                <h2 className="font-bold">
                STEP 6
                </h2>

                <div className="mt-2 flex items-center justify-between gap-4">
                    <p className="flex-1">
                        周囲の人に助けを求め、AEDを手配する（してもらう）
                    </p>
                </div>
            </section>
            <section className="rounded-lg bg-white p-4 shadow">
                <h2 className="font-bold">
                STEP 7
                </h2>

                <div className="mt-2 flex items-center justify-between gap-4">
                    <p className="flex-1">
                        AEDを開く<br/>
                        または電源を入れる<br/>
                        指示音声に従う
                    </p>

                    <Link      
                    to="/guide/aed"      
                    className="rounded-lg bg-green-600 px-4 py-2 font-bold text-white whitespace-nowrap">      
                        使い方を見る    
                    </Link>
                </div>
            </section>

        </div>
      </div>
    </main>
  );
}