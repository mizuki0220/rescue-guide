import { Link } from "react-router-dom";

import step1 from "../assets/recovery-position/step1.png";
import step2 from "../assets/recovery-position/step2.png";
import step3 from "../assets/recovery-position/step3.png";
import step4 from "../assets/recovery-position/step4.png";
import step5 from "../assets/recovery-position/step5.png";
import step6 from "../assets/recovery-position/step6.png";

export default function RecoveryPosition() {
  return (
    <main className="min-h-screen bg-slate-100 p-5">
      <div className="mx-auto max-w-md">
        <Link
          to="/guide/unconscious"
          className="inline-block rounded-lg bg-gray-600 px-4 py-2 font-bold text-white"
        >
          ← 戻る
        </Link>

        <h1 className="mt-6 mb-6 text-3xl font-bold">
          回復体位
        </h1>

        <div className="space-y-6">
            <section className="rounded-lg bg-white p-4 shadow">
                <p className="text-center text-xl font-bold">
                  サンプルサンプル
                </p>
                <img src={step1} className="text-center text-xl font-bold mx-auto"></img>
            </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              サンプルサンプル
            </p>
            <img src={step2} className="text-center text-xl font-bold mx-auto"></img>
          </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              サンプルサンプル
            </p>
            <img src={step3} className="text-center text-xl font-bold mx-auto"></img>
          </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              サンプルサンプル
            </p>
            <img src={step4} className="text-center text-xl font-bold mx-auto"></img>
          </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              サンプルサンプル
            </p>
            <img src={step5} className="text-center text-xl font-bold mx-auto"></img>
          </section>

          <section className="rounded-lg bg-white p-4 shadow">
            <p className="text-center text-xl font-bold">
              救急隊到着まで続ける
            </p>
            <img src={step6} className="text-center text-xl font-bold mx-auto"></img>
          </section>
        </div>
      </div>
    </main>
  );
}